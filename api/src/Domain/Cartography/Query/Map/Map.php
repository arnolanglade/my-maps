<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Map implements ReadModel
{
    private string $mapId;
    private string $name;
    private string $description;
    /** @var string[] */
    private array $cartographerAllowedToEditMap;
    /** @var Marker[] */
    private array $markers;

    /**
     * @param Marker[] $markers
     * @param string[] $cartographerAllowedToEditMap
     */
    public function __construct(
        string $mapId,
        string $name,
        string $description,
        array $cartographerAllowedToEditMap,
        array $markers
    ) {
        $this->mapId = $mapId;
        $this->name = $name;
        $this->description = $description;
        $this->cartographerAllowedToEditMap = $cartographerAllowedToEditMap;
        $this->markers = $markers;
    }

    /**
     * @param array{mapId: string, name: string, description: string, cartographerAllowedToEditMap: string, markers: string} $state
     */
    public static function fromState($state): self
    {
        return (new State($state, ['mapId', 'name', 'description', 'markers', 'cartographerAllowedToEditMap']))
            ->toObject(function (array $state) {
                try {
                    $markers = \Safe\json_decode($state['markers'], true);
                } catch (\Throwable $e) {
                    $markers = [];
                }

                return new self(
                    $state['mapId'],
                    $state['name'],
                    $state['description'],
                    \Safe\json_decode($state['cartographerAllowedToEditMap'], true),
                    \array_map(
                        /* @phpstan-ignore-next-line */
                        fn (array $marker): Marker => Marker::fromState($marker),
                        $markers
                    )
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
            'cartographersAllowedToEditMap' => $this->cartographerAllowedToEditMap,
            'markers' => \array_map(
                fn (Marker $marker) => $marker->normalize(),
                $this->markers
            ),
        ];
    }

    public function hasSameState(Map $map): bool
    {
        return md5(serialize($this)) === md5(serialize($map));
    }
}
