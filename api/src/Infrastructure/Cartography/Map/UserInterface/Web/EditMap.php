<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\Edition\EditMap as Command;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\SerializerInterface;

final class EditMap implements Controller
{
    public function __construct(
        private SerializerInterface $serializer,
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage
    ) {
    }

    public function __invoke(Request $request): Response
    {
        /** @var Command $command */
        $command = $this->serializer->deserialize($request->getContent(), Command::class, 'json');
        $command->cartographer = $this->tokenStorage->getToken()?->getUsername() ?? '';

        $this->commandBus->handle($command);

        return new JsonResponse(null, Response::HTTP_OK);
    }
}
