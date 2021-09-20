<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Query\MapGallery\UseCase\OpenMediaFromGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Libraries\MessageBus\Query\QueryBus;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

final class WebOpenMediaFromGallery implements Controller
{
    public function __construct(
        private QueryBus $queryBus
    ) {
    }

    #[Route('/maps/{mapId}/gallery/{media}', name: 'open_media_from_map_gallery', format: 'json', methods: ['GET'])]
    public function __invoke(string $mapId, string $media): Response
    {
        $this->queryBus->handle(new OpenMediaFromGallery(
            $mapId,
            $media,
        ));
        

        return new Response('', Response::HTTP_CREATED);
    }
}
