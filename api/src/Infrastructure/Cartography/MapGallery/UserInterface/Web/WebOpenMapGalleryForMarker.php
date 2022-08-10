<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\UseCase\MapGallery\OpenMapGalleryForMarker;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebOpenMapGalleryForMarker implements Controller
{
    public function __construct(
        private QueryBus $queryBus,
        private TokenStorageInterface $tokenStorage,
    ) {
    }

    #[Route('/maps/{mapId}/markerId/{markerId}/gallery', name: 'open_map_gallery_for_marker', format: 'json', methods: ['GET'])]
    public function __invoke(string $mapId, string $markerId): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $gallery = $this->queryBus->handle(new OpenMapGalleryForMarker(
            $cartographer,
            $mapId,
            $markerId,
        ));

        return new JsonResponse($gallery->normalize());
    }
}
