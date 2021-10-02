<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\MapGallery\UseCase\OpenMapGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebOpenMapGallery implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage,
    ) {
    }

    #[Route('/maps/{mapId}/gallery', name: 'open_map_gallery', format: 'json', methods: ['GET'])]
    public function __invoke(string $mapId): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $gallery = $this->queryBus->handle(new OpenMapGallery(
            $cartographer,
            $mapId,
        ));

        return new JsonResponse($gallery->normalize());
    }
}
