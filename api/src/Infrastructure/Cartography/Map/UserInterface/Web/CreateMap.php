<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\CreateMap as Command;
use MyMaps\Libraries\MessageBus\MessageBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Serializer\SerializerInterface;

final class CreateMap
{
    private SerializerInterface $serializer;
    private MessageBus $commandBus;

    public function __construct(SerializerInterface $serializer, MessageBus $commandBus)
    {
        $this->serializer = $serializer;
        $this->commandBus = $commandBus;
    }

    public function __invoke(Request $request): Response
    {
        /** @var Command $command */
        $command = $this->serializer->deserialize($request->getContent(), Command::class, 'json');
        $command->mapId = Uuid::uuid4()->toString();

        $this->commandBus->handle($command);

        return new JsonResponse(null, Response::HTTP_CREATED);
    }
}
