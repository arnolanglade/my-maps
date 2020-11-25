<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class Map implements ReadModel
{
    private string $mapId;
    private string $name;

    public function __construct(string $mapId, string $name)
    {
        $this->mapId = $mapId;
        $this->name = $name;
    }

    /**
     * @param array{mapId: string, name: string} $state
     */
    public static function fromState($state): self
    {
        $allowedKeys = ['mapId', 'name'];
        \Safe\sort($allowedKeys);

        $availableKeys = \array_keys($state);
        \Safe\sort($availableKeys);

        if ($availableKeys !== $allowedKeys) {
            $allowedKeysAsString = implode(', ', $allowedKeys);
            $availableKeysAsString = implode(', ', $availableKeys);
            throw new \InvalidArgumentException("The given state is invalid, allowed keys are {$allowedKeysAsString}, given {$availableKeysAsString}");
        }

        return new self($state['mapId'], $state['name']);
    }

    public function hasSameState(Map $map): bool
    {
        return md5(serialize($this)) === md5(serialize($map));
    }

    /**
     * @return array{mapId: string, name: string}
     */
    public function normalize(): array
    {
        return [
            'mapId' => $this->mapId,
            'name' => $this->name,
        ];
    }
}
