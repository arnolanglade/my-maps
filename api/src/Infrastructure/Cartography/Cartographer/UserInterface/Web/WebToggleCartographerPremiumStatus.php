<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\UseCase\Cartographer\ToggleCartographerPremiumStatus;
use MyMaps\Domain\Identity\Command\UseCase\Account\GrantRole\GrantRole;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\AccessDenied;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\Normalizer\AbstractNormalizer;
use Symfony\Component\Serializer\SerializerInterface;

final class WebToggleCartographerPremiumStatus implements Controller
{
    public function __construct(
        private TokenStorageInterface $tokenStorage,
        private CommandBus $commandBus,
        private SerializerInterface $serializer,
    ) {
    }

    #[Route(
        '/admin/cartographer/toggleCartographerPremiumStatus',
        name: 'toggle_cartographer_premium_status',
        methods: ['POST'],
        format: 'json'
    )]
    public function __invoke(Request $request): Response
    {
        /** @var ToggleCartographerPremiumStatus $command */
        $command = $this->serializer->deserialize(
            $request->getContent(),
            ToggleCartographerPremiumStatus::class,
            'json',
            [
                AbstractNormalizer::DEFAULT_CONSTRUCTOR_ARGUMENTS => [
                    ToggleCartographerPremiumStatus::class => [
                        'administrator' => $this->tokenStorage->getToken()?->getUserIdentifier() ?? '',
                    ],
                ],
            ]
        );
        try {
            $this->commandBus->handle($command);

            if ($command->isPremium) {
                $this->commandBus->handle(new GrantRole($command->administrator, $command->cartographer, 'ROLE_PREMIUM_USER'));
            } else {
                $this->commandBus->handle(new GrantRole($command->administrator, $command->cartographer, 'ROLE_USER'));
            }
        } catch (AccessDenied $exception) {
            throw new AccessDeniedHttpException('Access denied', $exception);
        }

        return new JsonResponse();
    }
}
