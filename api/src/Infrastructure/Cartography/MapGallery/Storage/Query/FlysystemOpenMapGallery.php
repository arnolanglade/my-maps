<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\MapGallery\Storage\Query;

use Doctrine\DBAL\Connection;
use MyMaps\Domain\Cartography\Query\MapGallery\Asset;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGallery;
use MyMaps\Domain\Cartography\Query\MapGallery\OpenMapGallery;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;

class FlysystemOpenMapGallery implements OpenMapGallery
{
    public function __construct(
        private Connection $connection,
        private UrlGeneratorInterface $router,
        private string $env
    ) {
    }

    public function __invoke(string $mapId): MapGallery
    {
        $mapName = $this->fetchMapName($mapId);
        $asset = $this->fetchAsset($mapId);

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

        return new MapGallery(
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

        /* @phpstan-ignore-next-line */
        return $map;
    }

    private function fetchAsset(string $mapId): \Generator
    {
        try {
            $statement = $this->connection->executeQuery(
                <<<SQL
                SELECT "assetId", path, map."mapId", filename, width, height 
                FROM asset 
                INNER JOIN map ON "assetId" = ANY(map."mapGallery")
                WHERE map."mapId" = :mapId
                ORDER BY "tookAt" desc
                SQL,
                ['mapId' => $mapId]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        while ($map = $statement->fetchAssociative()) {
            yield $map;
        }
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
