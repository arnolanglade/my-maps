<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Cartographer\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Cartographer\UseCase\GrantToPremiumCartographer;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\Normalizer\AbstractNormalizer;
use Symfony\Component\Serializer\SerializerInterface;

final class WebGrantToPremiumCartographer implements Controller
{
    public function __construct(
        private TokenStorageInterface $tokenStorage,
        private CommandBus $commandBus,
        private SerializerInterface $serializer,
    ) {
    }

    #[Route(
        '/admin/cartographer/grant-to-premium-cartographer',
        name: 'grant_to_premium_cartographer',
        methods: ['POST'],
        format: 'json'
    )]
    public function __invoke(Request $request): Response
    {
        /** @var GrantToPremiumCartographer $command */
        $command = $this->serializer->deserialize(
            $request->getContent(),
            GrantToPremiumCartographer::class,
            'json',
            [
                AbstractNormalizer::DEFAULT_CONSTRUCTOR_ARGUMENTS => [
                    GrantToPremiumCartographer::class => [
                        'administrator' => $this->tokenStorage->getToken()?->getUsername() ?? '',
                    ],
                ],
            ]
        );

        $this->commandBus->handle($command);

        return new JsonResponse();
    }
}
