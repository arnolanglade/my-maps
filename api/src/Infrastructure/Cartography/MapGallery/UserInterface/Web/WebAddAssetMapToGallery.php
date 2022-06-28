<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\UserInterface\Web;

use MyMaps\Domain\Cartography\Command\Map\UseCase\AddAssetToMapGallery;
use MyMaps\Infrastructure\Application\Controller;
use MyMaps\Infrastructure\Cartography\MapGallery\ExifData;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;

final class WebAddAssetMapToGallery implements Controller
{
    public function __construct(
        private CommandBus $commandBus,
        private TokenStorageInterface $tokenStorage,
    ) {
    }

    #[Route('/maps/{mapId}/gallery', name: 'add_asset_to_map_gallery', format: 'json', methods: ['POST'])]
    public function __invoke(string $mapId, Request $request): Response
    {
        $cartographer = $this->tokenStorage->getToken()?->getUserIdentifier() ?? '';
        $files = $request->files->all();

        foreach ($files as $file) {
            $data = @\exif_read_data($file->getRealPath());
            /* @phpstan-ignore-next-line */
            $exifData = new ExifData(false === $data ? [] : $data);

            $this->commandBus->handle(new AddAssetToMapGallery(
                Uuid::uuid4()->toString(),
                $mapId,
                $cartographer,
                $file->getClientOriginalName(),
                $exifData->width(),
                $exifData->height(),
                $file->getContent(),
                $exifData->tookAt()
            ));
        }

        return new Response('', Response::HTTP_CREATED);
    }
}
