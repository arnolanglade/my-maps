<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Query;

use League\Flysystem\FilesystemOperator;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Query\MapGallery\Media;
use MyMaps\Domain\Cartography\Query\MapGallery\Thumbnail;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Routing\RouterInterface;

class FlysystemMapGallery implements MapGallery
{
    public function __construct(
        private FilesystemOperator $mapGalleryFilesystem,
        private RouterInterface $router,
    ) {
    }

    public function open(string $mapId, string $fileName): ReadModel
    {
        $path = "maps/{$mapId}/{$fileName}";

        try {
            $content = $this->mapGalleryFilesystem->readStream($path);
            $mimeType = $this->mapGalleryFilesystem->mimeType($path);
            $fileSize = $this->mapGalleryFilesystem->fileSize($path);    
        } catch (\Throwable $e) {
            throw new \LogicException("You cannot open the medium {$path}", 0, $e);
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
            /* @var StorageAttributes $medium */
            try {
                foreach ($media as $medium) {
                    $fileInfo = new \SplFileInfo($medium->path());
                    $filename = $fileInfo->getBasename();

                    $url = $this->router->generate(
                        'open_media_from_map_gallery',
                        [
                            'mapId' => $mapId,
                            'filename' => $filename,
                        ],
                        UrlGeneratorInterface::ABSOLUTE_URL
                    );

                    \Safe\preg_match('/\/(?<width>\d+)x(?<height>\d+)\-/', $medium->path(), $matches);

                    yield new Thumbnail($url, (int) $matches['width'], (int) $matches['height']);
                }
            } catch (\Throwable) {
            }
        })($media);

        return new SetOfReadModel($generator);
    }
}
