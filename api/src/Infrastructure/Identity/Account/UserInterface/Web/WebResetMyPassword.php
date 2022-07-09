<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\UserInterface\Web;

use MyMaps\Domain\Identity\Command\UseCase\Account\ResetPassword\ResetMyPassword;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\SerializerInterface;

final class WebResetMyPassword implements Controller
{
    public function __construct(
        private CommandBus $commandBus,
        private SerializerInterface $serializer
    ) {
    }

    #[Route('/accounts/reset-password', name: 'reset_password', format: 'json', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        /** @var ResetMyPassword $command */
        $command = $this->serializer->deserialize($request->getContent(), ResetMyPassword::class, 'json');

        $this->commandBus->handle($command);

        return new Response();
    }
}
