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
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Serializer\Normalizer\AbstractNormalizer;
use Symfony\Component\Serializer\SerializerInterface;

final class WebCreateAnAccount implements Controller
{
    public function __construct(
        private SerializerInterface $serializer,
        private CommandBus $commandBus
    ) {
    }

    #[Route('/accounts', name: 'create_an_account', format: 'json', methods: ['POST'])]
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
