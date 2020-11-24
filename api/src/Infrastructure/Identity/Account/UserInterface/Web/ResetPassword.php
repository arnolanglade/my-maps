<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\UserInterface\Web;

use MyMaps\Domain\Identity\Command\Account\UseCase\ResetPassword\ResetMyPassword;
use MyMaps\Libraries\MessageBus\MessageBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Serializer\SerializerInterface;

final class ResetPassword
{
    private MessageBus $commandBus;
    private SerializerInterface $serializer;

    public function __construct(MessageBus $commandBus, SerializerInterface $serializer)
    {
        $this->commandBus = $commandBus;
        $this->serializer = $serializer;
    }

    public function __invoke(Request $request): Response
    {
        /** @var ResetMyPassword $command */
        $command = $this->serializer->deserialize($request->getContent(), ResetMyPassword::class, 'json');

        $this->commandBus->handle($command);

        return new Response();
    }
}
