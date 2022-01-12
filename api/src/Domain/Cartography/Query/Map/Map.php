<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Map implements ReadModel
{
    /**
     * @param Marker[] $markers
     * @param string[] $markerCategories
     * @param string[] $cartographersAllowedToEditMap
     */
    public function __construct(
        private string $mapId,
        private string $name,
        private string $description,
        private array $cartographersAllowedToEditMap,
        private bool $accessibleThroughLink,
        private string $owner,
        private string $tag,
        private array $markerCategories,
        private array $markers
    ) {
    }

    /**
     * @param array{mapId: string, name: string, description: string, cartographersAllowedToEditMap: string, markers: string, tag: string, markerCategories: string} $state
     */
    public static function fromState($state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State(
            $state,
            [
                'mapId',
                'name',
                'description',
                'markers',
                'cartographersAllowedToEditMap',
                'owner',
                'accessibleThroughLink',
                'tag',
                'markerCategories',
                'assetGallery',
            ]
        ))
            ->toObject(function (array $state) {
                try {
                    $markers = \Safe\json_decode($state['markers'], true);
                } catch (\Throwable) {
                    $markers = [];
                }

                try {
                    /** @var string[] $cartographersAllowedToEditMap */
                    $cartographersAllowedToEditMap = \Safe\json_decode($state['cartographersAllowedToEditMap'], true);
                } catch (\Throwable) {
                    $cartographersAllowedToEditMap = [];
                }

                try {
                    /** @var string[] $markerCategories */
                    $markerCategories = \Safe\json_decode($state['markerCategories'], true);
                } catch (\Throwable) {
                    $markerCategories = [];
                }

                return new self(
                    $state['mapId'],
                    $state['name'],
                    $state['description'],
                    $cartographersAllowedToEditMap,
                    $state['accessibleThroughLink'],
                    $state['owner'],
                    $state['tag'],
                    $markerCategories,
                    \array_map(
                        /* @phpstan-ignore-next-line */
                        function (array $marker) use ($state): Marker {
                            $marker['assetGallery'] = $state['assetGallery'];

                            /* @phpstan-ignore-next-line */
                            return Marker::fromState($marker);
                        },
                        /* @phpstan-ignore-next-line */
                        $markers
                    ),
                );
            });
    }

    /**
     * @return array{mapId: string, name: string, cartographersAllowedToEditMap: string[], markers: array<int, array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: string[]}>}
     */
    public function normalize(): array
    {
        return [
            'mapId' => $this->mapId,
            'name' => $this->name,
            'description' => $this->description,
            'cartographersAllowedToEditMap' => $this->cartographersAllowedToEditMap,
            'accessibleThroughLink' => $this->accessibleThroughLink,
            'owner' => $this->owner,
            'tag' => $this->tag,
            'markerCategories' => $this->markerCategories,
            'markers' => \array_map(
                fn (Marker $marker) => $marker->normalize(),
                $this->markers
            ),
        ];
    }

    public function hasSameState(Map $map): bool
    {
        return $this == $map;
    }
}
