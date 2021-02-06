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
    /** @var Marker[] */
    private array $markers;

    /**
     * @param Marker[] $markers
     */
    public function __construct(
        string $mapId,
        string $name,
        string $description,
        array $markers
    ) {
        $this->mapId = $mapId;
        $this->name = $name;
        $this->description = $description;
        $this->markers = $markers;
    }

    /**
     * @param array{mapId: string, name: string, description: string, markers: string} $state
     */
    public static function fromState($state): self
    {
        return (new State($state, ['mapId', 'name', 'description', 'markers']))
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
                    \array_map(
                        /* @phpstan-ignore-next-line */
                        fn (array $marker): Marker => Marker::fromState($marker),
                        $markers
                    )
                );
            });
    }

    /**
     * @return array{mapId: string, name: string, markers: array<int, array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: array<int, array{code: string, icon: string}>, addedToMap: bool, icon: string, color: string}>}
     */
    public function normalize(): array
    {
        return [
            'mapId' => $this->mapId,
            'name' => $this->name,
            'description' => $this->description,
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
