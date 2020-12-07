<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\CreateMap as Command;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\SerializerInterface;

final class CreateMap implements Controller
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
        /** @var Command $command */
        $command = $this->serializer->deserialize($request->getContent(), Command::class, 'json');
        $command->mapId = Uuid::uuid4()->toString();
        if (null !== $this->tokenStorage->getToken()) {
            $command->cartographer = $this->tokenStorage->getToken()->getUsername();
        }

        $this->commandBus->handle($command);

        return new JsonResponse(null, Response::HTTP_CREATED);
    }
}
