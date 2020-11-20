<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Map;

use MyMaps\Libraries\MessageBus\PrivateMessageRecorderCapabilities;

final class Map
{
    use PrivateMessageRecorderCapabilities;

    private string $mapId;
    private string $name;

    public function __construct(string $mapId, string $name)
    {
        $this->mapId = $mapId;
        $this->name = $name;

        $this->recordEvent(new MapCreated($mapId, $name));
    }

    public static function create(string $mapId, string $name)
    {
        return new self($mapId, $name);
    }

    /**
     * @param array{mapId: string, name: string} $state
     */
    public static function fromState(array $state): self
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

        $map = new self($state['mapId'], $state['name']);
        $map->eraseRecordedEvents();

        return $map;
    }

    public function id(): string
    {
        return $this->mapId;
    }

    /**
     * @param array{mapId: string, name: string} $state
     */
    public function toState(): array
    {
        return [
            'mapId' => (string) $this->mapId,
            'name' => (string) $this->name,
        ];
    }

    public function hasSameState(Map $map): bool
    {
        return md5(serialize([
                'mapId' => (string) $this->mapId,
                'name' => (string) $this->name,
            ])) === md5(serialize([
                'mapId' => (string) $map->mapId,
                'name' => (string) $map->name,
            ]));
    }
}
