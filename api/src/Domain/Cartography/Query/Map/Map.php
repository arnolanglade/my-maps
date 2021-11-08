<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Map implements ReadModel
{
    /**
     * @param Marker[] $markers
     * @param string[] $cartographersAllowedToEditMap
     * @param string[] $markerCategories
     */
    public function __construct(
        private string $mapId,
        private string $name,
        private string $description,
        private array $cartographersAllowedToEditMap,
        private bool $accessibleThroughLink,
        private string $owner,
        private string $tag,
        private array $markers,
        private array $markerCategories,
    ) {
    }

    /**
     * @param array{mapId: string, name: string, description: string, cartographersAllowedToEditMap: string, markers: string, tag: string, markerCategories: string} $state
     */
    public static function fromState($state): self
    {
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
            ]
        ))
            ->toObject(function (array $state) {
                try {
                    $markers = \Safe\json_decode($state['markers'], true);
                } catch (\Throwable) {
                    $markers = [];
                }

                try {
                    $cartographersAllowedToEditMap = \Safe\json_decode($state['cartographersAllowedToEditMap'], true);
                } catch (\Throwable) {
                    $cartographersAllowedToEditMap = [];
                }

                try {
                    $mapMarkerCategories = \Safe\json_decode($state['markerCategories'], true);
                } catch (\Throwable) {
                    $mapMarkerCategories = [];
                }

                return new self(
                    $state['mapId'],
                    $state['name'],
                    $state['description'],
                    $cartographersAllowedToEditMap,
                    $state['accessibleThroughLink'],
                    $state['owner'],
                    $state['tag'],
                    \array_map(
                        /* @phpstan-ignore-next-line */
                        fn (array $marker): Marker => Marker::fromState($marker),
                        $markers
                    ),
                    $mapMarkerCategories
                );
            });
    }

    /**
     * @return array{mapId: string, name: string, cartographersAllowedToEditMap: string[], markers: array<int, array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: array<int, array{code: string, icon: string}>, addedToMap: bool, icon: string, color: string}>}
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
            'markers' => \array_map(
                fn (Marker $marker) => $marker->normalize(),
                $this->markers
            ),
            'markerCategories' => $this->markerCategories
        ];
    }

    public function hasSameState(Map $map): bool
    {
        return $this == $map;
    }
}
