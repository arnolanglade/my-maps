<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\UserInterface\Web;

use MyMaps\Domain\Identity\Command\Account\UseCase\Creation\CreateAnAccount;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Serializer\Normalizer\AbstractNormalizer;
use Symfony\Component\Serializer\SerializerInterface;

final class CreateAccount implements Controller
{
    private SerializerInterface $serializer;
    private CommandBus $commandBus;

    public function __construct(SerializerInterface $serializer, CommandBus $commandBus)
    {
        $this->serializer = $serializer;
        $this->commandBus = $commandBus;
    }

    public function __invoke(Request $request): Response
    {
        /** @var CreateAnAccount $command */
        $command = $this->serializer->deserialize(
            $request->getContent(),
            CreateAnAccount::class,
            'json',
            [AbstractNormalizer::DEFAULT_CONSTRUCTOR_ARGUMENTS => [
                CreateAnAccount::class => ['accountId' => Uuid::uuid4()->toString()],
            ]]
        );

        $this->commandBus->handle($command);

        return new JsonResponse(null, Response::HTTP_CREATED);
    }
}
