<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Query;

use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Service\FilterService;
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
        private RouterInterface $router,
    ) {
    }

    public function open(string $mapId, string $filter, string $fileName): ReadModel
    {
        $mediaPath = "maps/{$mapId}/{$fileName}";
        $this->filterService->warmUpCache($mediaPath, $filter);

        $filteredMediaPath = "/cache/thumbnail/$mediaPath";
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

    public function openGallery(string $mapId): SetOfReadModel
    {
        try {
            $media = $this->mapGalleryFilesystem->listContents("maps/{$mapId}");
        } catch (\Throwable $e) {
            return SetOfReadModel::empty();
        }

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

        return new SetOfReadModel($generator);
    }
}
