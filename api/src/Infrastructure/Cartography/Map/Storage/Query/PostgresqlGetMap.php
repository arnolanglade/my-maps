<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Cartography\Map\Storage\Query;

use Doctrine\DBAL\Connection;
use MyMaps\Domain\Cartography\Query\Map\GetMap;
use MyMaps\Domain\Cartography\Query\Map\Map;
use MyMaps\Domain\Cartography\Query\Map\UnknownMap;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Symfony\Component\Routing\RouterInterface;

class PostgresqlGetMap implements GetMap
{
    public function __construct(
        private Connection $connection,
        private RouterInterface $router,
    ) {
    }

    public function __invoke(string $mapId, string $cartographer, bool $accessibleThroughLink): ReadModel
    {
        $accessibleThroughLinkSql = '';
        if ($accessibleThroughLink) {
            $accessibleThroughLinkSql = 'AND (marker."hideOnMapAccessibleThroughLink" = false AND map."accessibleThroughLink" = true OR map."accessibleThroughLink" = false)';
        }
        try {
            $sql = <<<SQL
                SELECT 
                    map."mapId", 
                    map.owner, 
                    map.name, 
                    map.description, 
                    map."accessibleThroughLink", 
                    array_to_json(map."cartographersAllowedToEditMap") AS "cartographersAllowedToEditMap",
                    map.owner,
                    map.tag,
                    array_to_json(map."markerCategories") AS "markerCategories",
                    COALESCE(
                        json_agg(
                            json_build_object(
                                'markerId', marker."markerId",
                                'mapboxId', marker."mapboxId",
                                'categories', marker."categories",
                                'address', marker."address",
                                'description', marker."description",
                                'link', marker."link",
                                'name', marker."name",
                                'longitude', marker."longitude",
                                'latitude', marker."latitude",
                                'categoryOrder', marker.categories,
                                'categories', array_to_json(marker.categories),
                                'hideOnMapAccessibleThroughLink', marker."hideOnMapAccessibleThroughLink",
                                'addedAt', marker."addedAt",
                                'markerGallery', array_to_json(marker."markerGallery")
                            )
                        ) FILTER (WHERE marker."markerId" IS NOT NULL $accessibleThroughLinkSql), 
                        '[]'
                    ) AS markers
                FROM map
                LEFT JOIN marker ON map."mapId" = marker."mapId"
                WHERE map."mapId" = :mapId
                AND (owner = :cartographer OR :cartographer = ANY(map."cartographersAllowedToEditMap") OR map."accessibleThroughLink")
                GROUP BY map."mapId"
            SQL;
            $statement = $this->connection->executeQuery($sql, ['mapId' => $mapId, 'cartographer' => $cartographer]);
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        if (false === $map = $statement->fetchAssociative()) {
            throw UnknownMap::withId($mapId);
        }

        $context = $this->router->getContext();
        $context->setBaseUrl('/api');

        /* @phpstan-ignore-next-line */
        $markers = \Safe\json_decode($map['markers'], true);
        $assets = [];
        /* @phpstan-ignore-next-line */
        foreach ($markers as $marker) {
            /* @phpstan-ignore-next-line */
            foreach ($marker['markerGallery'] as $assetId) {
                /* @phpstan-ignore-next-line */
                $asset = $this->fetchAssetFilename($assetId);
                $thumbnailUrl = $this->router->generate(
                    'open_asset',
                    [
                        'mapId' => $mapId,
                        'filter' => 'thumbnail',
                        'filename' => $asset['filename'],
                    ],
                    UrlGeneratorInterface::ABSOLUTE_URL
                );
                $previewUrl = $this->router->generate(
                    'open_asset',
                    [
                        'mapId' => $mapId,
                        'filter' => 'preview',
                        'filename' => $asset['filename'],
                    ],
                    UrlGeneratorInterface::ABSOLUTE_URL
                );
                /* @phpstan-ignore-next-line */
                $assets[$marker['markerId']][$assetId] = [
                    'thumbnail' => $thumbnailUrl,
                    'preview' => $previewUrl,
                    'width' => $asset['width'],
                    'height' => $asset['height'],
                ];
            }
        }

        $map['assetGallery'] = $assets;

        /* @phpstan-ignore-next-line */
        return Map::fromState($map);
    }

    /**
     * @return array{filename: string, width: string, height: string}
     */
    private function fetchAssetFilename(string $assetId): array
    {
        try {
            $statement = $this->connection->executeQuery(
                <<<SQL
                SELECT filename, width, height
                FROM asset
                WHERE "assetId" = :assetId
                SQL,
                ['assetId' => $assetId]
            );
        } catch (\Exception $e) {
            throw new \LogicException("SQL query failed {$e->getMessage()}", 0, $e);
        }

        if ($asset = $statement->fetchAssociative()) {
            /* @phpstan-ignore-next-line */
            return $asset;
        }

        throw new \LogicException('SQL query failed');
    }
}
