<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\UserInterface\Web;

use MyMaps\Domain\Identity\Write\Account\UseCase\CreateAnAccount;
use MyMaps\Libraries\MessageBus\MessageBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Serializer\SerializerInterface;

final class CreateAccount
{
    private SerializerInterface $serializer;
    private MessageBus $commandBus;

    public function __construct(SerializerInterface $serializer, MessageBus $commandBus)
    {
        $this->serializer = $serializer;
        $this->commandBus = $commandBus;
    }

    public function __invoke(string $catalogCode, string $tenantId, Request $request): Response
    {
        /** @var CreateAnAccount $command */
        $command = $this->serializer->deserialize($request->getContent(), CreateAnAccount::class, 'json');
        $command->accountId = Uuid::uuid4()->toString();

        $this->commandBus->handle($command);

        return new JsonResponse(new \stdClass(), Response::HTTP_CREATED);
    }
}
