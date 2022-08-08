<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\UseCase\MarkerCategory\ChangeCategoryIcon;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\AccessDenied;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\AccessDeniedHttpException;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\SerializerInterface;

final class WebChangeMarkerCategoryIcon implements Controller
{
    public function __construct(
        private SerializerInterface $serializer,
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route('/admin/categories/change-icon', name: 'change_icon_category', format: 'json', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        /** @var ChangeCategoryIcon $command */
        $command = $this->serializer->deserialize($request->getContent(), ChangeCategoryIcon::class, 'json');
        $command->administrator = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';

        try {
            $this->commandBus->handle($command);
        } catch (AccessDenied $exception) {
            throw new AccessDeniedHttpException('Access denied', $exception);
        }

        return new Response();
    }
}
