<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MarkerCategory\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\MarkerCategory\UseCase\ChangeIcon\ChangeCategoryIcon;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\SerializerInterface;

final class WebChangeCategoryIcon implements Controller
{
    public function __construct(
        private SerializerInterface $serializer,
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    #[Route('/settings/categories/change-icon', name: 'change_icon_category', format: 'json', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        /** @var ChangeCategoryIcon $command */
        $command = $this->serializer->deserialize($request->getContent(), ChangeCategoryIcon::class, 'json');
        $command->administrator = $this->tokenStorage->getToken()?->getUsername() ?? '';

        $this->commandBus->handle($command);

        return new Response();
    }
}
