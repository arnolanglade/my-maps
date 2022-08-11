<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Query;

use Doctrine\DBAL\Connection;
use MyMaps\Domain\Cartography\Query\MapGallery\Asset;
use MyMaps\Domain\Cartography\Query\MapGallery\GetMapGalleryToAssociateAssetToMarker;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGalleryWithMarkerGallery;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

class FlysystemGetMapGalleryToAssociateAssetToMarker implements GetMapGalleryToAssociateAssetToMarker
{
    public function __construct(
        private Connection $connection,
        private UrlGeneratorInterface $router,
        private string $env
    ) {
    }

    public function __invoke(string $mapId, string $markerId): MapGalleryWithMarkerGallery
    {
        $asset = $this->fetchAsset($mapId);
        $markerGallery = $this->fetchMarkerGallery($markerId);

        $context = $this->router->getContext();
        $context->setScheme('prod' === $this->env ? 'https' : 'http');
        $context->setBaseUrl('/api');

        $generator = (function (iterable $asset) use ($mapId): \Generator {
            foreach ($asset as $medium) {
                $fileInfo = new \SplFileInfo($medium['path']);
                $filename = $fileInfo->getBasename();

                $thumbnailUrl = $this->generateAssetRoute($mapId, $filename, 'thumbnail');
                $previewUrl = $this->generateAssetRoute($mapId, $filename, 'preview');

                yield new Asset(
                    $medium['assetId'],
                    $thumbnailUrl,
                    $previewUrl,
                    $medium['width'],
                    $medium['height']
                );
            }
        })($asset);

        return new MapGalleryWithMarkerGallery(
            $markerGallery,
            new SetOfReadModel($generator)
        );
    }

    private function fetchAsset(string $mapId): \Generator
    {
        try {
            $statement = $this->connection->executeQuery(
                <<<SQL
                SELECT "assetId", path, "mapId", filename, width, height 
                FROM asset 
                WHERE asset."mapId" = :mapId
                ORDER BY "tookAt" desc
                SQL,
                ['mapId' => $mapId]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        while ($asset = $statement->fetchAssociative()) {
            yield $asset;
        }
    }

    /**
     * @return string[]
     */
    private function fetchMarkerGallery(string $markerId): array
    {
        try {
            $statement = $this->connection->executeQuery(
                <<<SQL
                SELECT array_to_json("markerGallery") AS markerGallery
                FROM marker 
                WHERE "markerId" = :markerId
                SQL,
                ['markerId' => $markerId]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        if (false === $markerGallery = $statement->fetchOne()) {
            throw new \LogicException('Cannot get the marker gallery');
        }

        /* @phpstan-ignore-next-line */
        return \Safe\json_decode($markerGallery);
    }

    public function generateAssetRoute(string $mapId, string $filename, string $filter): string
    {
        return $this->router->generate(
            'open_asset',
            [
                'mapId' => $mapId,
                'filter' => $filter,
                'filename' => $filename,
            ],
            UrlGeneratorInterface::ABSOLUTE_URL
        );
    }
}
