<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Category\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Category\UseCase\ChangeIcon\ChangeCategoryIcon;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\SerializerInterface;

final class ChangeIcon implements Controller
{
    private SerializerInterface $serializer;
    private CommandBus $commandBus;
    private TokenStorageInterface $tokenStorage;

    public function __construct(
        SerializerInterface $serializer,
        CommandBus $commandBus,
        TokenStorageInterface $tokenStorage
    ) {
        $this->serializer = $serializer;
        $this->commandBus = $commandBus;
        $this->tokenStorage = $tokenStorage;
    }

    public function __invoke(Request $request): Response
    {
        /** @var ChangeCategoryIcon $command */
        $command = $this->serializer->deserialize($request->getContent(), ChangeCategoryIcon::class, 'json');
        if (null !== $this->tokenStorage->getToken()) {
            $command->administrator = $this->tokenStorage->getToken()->getUsername();
        }

        $this->commandBus->handle($command);

        return new Response();
    }
}
