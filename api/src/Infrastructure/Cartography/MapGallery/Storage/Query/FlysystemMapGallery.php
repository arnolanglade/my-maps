<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Query;

use Doctrine\DBAL\Connection;
use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
use MyMaps\Domain\Cartography\Query\MapGallery\Gallery;
use MyMaps\Domain\Cartography\Query\MapGallery\GalleryItem;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Query\MapGallery\Media;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Routing\RouterInterface;

class FlysystemMapGallery implements MapGallery
{
    public function __construct(
        private FilterService $filterService,
        private FilesystemInterface $mediaCacheFilesystem,
        private FilesystemInterface $mapGalleryFilesystem,
        private Connection $connection,
        private RouterInterface $router,
    ) {
    }

    public function open(string $mapId, string $filter, string $fileName): ReadModel
    {
        $mediaPath = "maps/{$mapId}/{$fileName}";
        $this->filterService->warmUpCache($mediaPath, $filter);

        $filteredMediaPath = "/cache/$filter/$mediaPath";
        if (false === $content = $this->mediaCacheFilesystem->readStream($filteredMediaPath)) {
            throw new \LogicException("You cannot open the medium {$filteredMediaPath}");
        }
        if (false === $mimeType = $this->mediaCacheFilesystem->getMimetype($filteredMediaPath)) {
            throw new \LogicException("You cannot open the medium {$filteredMediaPath}");
        }
        if (false === $fileSize = $this->mediaCacheFilesystem->getSize($filteredMediaPath)) {
            throw new \LogicException("You cannot open the medium {$filteredMediaPath}");
        }

        return new Media(
            $mimeType,
            $fileSize,
            $content,
        );
    }

    public function openGallery(string $mapId): Gallery
    {
        $mapName = $this->fetchMapName($mapId);
        $media = $this->mapGalleryFilesystem->listContents("maps/{$mapId}");

        $context = $this->router->getContext();
        $context->setBaseUrl('/api');

        $generator = (function (iterable $media) use ($mapId): \Generator {
            try {
                foreach ($media as $medium) {
                    $fileInfo = new \SplFileInfo($medium['path']);
                    $filename = $fileInfo->getBasename();

                    $thumbnailUrl = $this->router->generate(
                        'open_media_from_map_gallery',
                        [
                            'mapId' => $mapId,
                            'filter' => 'thumbnail',
                            'filename' => $filename,
                        ],
                        UrlGeneratorInterface::ABSOLUTE_URL
                    );

                    $previewUrl = $this->router->generate(
                        'open_media_from_map_gallery',
                        [
                            'mapId' => $mapId,
                            'filter' => 'preview',
                            'filename' => $filename,
                        ],
                        UrlGeneratorInterface::ABSOLUTE_URL
                    );

                    \Safe\preg_match('/\/(?<width>\d+)x(?<height>\d+)\-/', $medium['path'], $matches);

                    yield new GalleryItem(
                        $thumbnailUrl,
                        $previewUrl,
                        (int) $matches['width'],
                        (int) $matches['height']
                    );
                }
            } catch (\Throwable) {
            }
        })($media);

        return new Gallery(
            $mapName,
            new SetOfReadModel($generator)
        );
    }

    private function fetchMapName(string $mapId): string
    {
        try {
            $statement = $this->connection->executeQuery(
                'SELECT name FROM map WHERE "mapId" = :mapId',
                ['mapId' => $mapId]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        if (false === $map = $statement->fetchOne()) {
            throw new \LogicException('Cannot get the map name');
        }

        return $map;
    }
}
