<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\CreateMap;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\HttpKernelInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\SerializerInterface;

final class WebCreateMap implements Controller
{
    public function __construct(
        private SerializerInterface $serializer,
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage,
        private HttpKernelInterface $kernel,
    ) {
    }

    #[Route('/maps', name: 'create_map', format: 'json', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        /** @var CreateMap $command */
        $command = $this->serializer->deserialize($request->getContent(), CreateMap::class, 'json');
        $command->mapId = Uuid::uuid4()->toString();
        $command->cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';

        $this->commandBus->handle($command);

        $attributes['_controller'] = WebOpenMap::class;
        $attributes['mapId'] = $command->mapId;
        $subRequest = $request->duplicate([], null, $attributes);

        return $this->kernel->handle($subRequest, HttpKernelInterface::SUB_REQUEST);
    }
}
