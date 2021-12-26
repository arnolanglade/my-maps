<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\AddMarkerToMap;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\HttpKernelInterface;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Serializer\Normalizer\AbstractNormalizer;
use Symfony\Component\Serializer\SerializerInterface;

final class WebAddMarkerToMap implements Controller
{
    public function __construct(
        private SerializerInterface $serializer,
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage,
        private HttpKernelInterface $kernel,
        private RequestStack $requestStack
    ) {
    }

    #[Route('/maps/add-markers', name: 'add_marker_to_map', format: 'json', methods: ['POST'])]
    public function __invoke(Request $request): Response
    {
        /** @var AddMarkerToMap $command */
        $command = $this->serializer->deserialize(
            $request->getContent(),
            AddMarkerToMap::class,
            'json',
            [
                AbstractNormalizer::DEFAULT_CONSTRUCTOR_ARGUMENTS => [
                    AddMarkerToMap::class => [
                        'cartographer' => $this->tokenStorage->getToken()?->getUserIdentifier() ?? '',
                    ],
                ],
            ]
        );

        $command->markerId = Uuid::uuid4()->toString();

        $this->commandBus->handle($command);

        if (null === $request = $this->requestStack->getCurrentRequest()) {
            throw new \RuntimeException('The request must not be empty');
        }

        $attributes['_controller'] = WebOpenMap::class;
        $attributes['mapId'] = $command->mapId();
        $subRequest = $request->duplicate([], null, $attributes);

        return $this->kernel->handle($subRequest, HttpKernelInterface::SUB_REQUEST);
    }
}
