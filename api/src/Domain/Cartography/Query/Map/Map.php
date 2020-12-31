<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Map implements ReadModel
{
    private string $mapId;
    private string $name;
    /** @var array<int, array<string, string>> */
    private array $markers;

    /**
     * @param array<int, array<string, string>> $markers
     */
    public function __construct(string $mapId, string $name, array $markers)
    {
        $this->mapId = $mapId;
        $this->name = $name;
        $this->markers = $markers;
    }

    /**
     * @param array{mapId: string, name: string, markers: string} $state
     */
    public static function fromState($state): self
    {
        return (new State($state, ['mapId', 'name', 'markers']))
            ->toObject(function (array $state) {
                try {
                    $markers = \Safe\json_decode($state['markers'], true);
                } catch (\Throwable $e) {
                    $markers = [];
                }

                $markers = \array_map(
                    fn (array $marker) => $marker + ['addedToMap' => true],
                    $markers
                );

                return new self(
                    $state['mapId'],
                    $state['name'],
                    $markers
                );
            });
    }

    /**
     * @return array{mapId: string, name: string, markers: array<int, array<string, string>>}
     */
    public function normalize(): array
    {
        return [
            'mapId' => $this->mapId,
            'name' => $this->name,
            'markers' => $this->markers,
        ];
    }

    public function hasSameState(Map $map): bool
    {
        return md5(serialize($this)) === md5(serialize($map));
    }
}
