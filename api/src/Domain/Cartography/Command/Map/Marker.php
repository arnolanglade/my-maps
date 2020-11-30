<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

final class Marker
{
    private string $markerId;
    private string $icon;
    private float $latitude;
    private float $longitude;

    public function __construct(
        string $markerId,
        string $icon,
        float $latitude,
        float $longitude
    )
    {
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
    }

    public static function fromState(array $state): self
    {
        $allowedKeys = ['markerId', 'icon', 'latitude', 'longitude'];
        $availableKeys = \array_filter(
            \array_keys($state),
            fn(string $key) => \in_array($key, $allowedKeys)
        );

        if (\count($allowedKeys) !== \count($availableKeys)) {
            $implode = fn (array $keys) => implode(', ', $keys);
            throw new \InvalidArgumentException(
                "The given state is invalid, allowed keys are {$implode($allowedKeys)}, given {$implode($availableKeys)}"
            );
        }

        return new self($state['markerId'], $state['icon'], $state['latitude'], $state['longitude']);
    }

    public function toArray()
    {
        return [
            'markerId' => $this->markerId,
            'icon' => $this->icon,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
        ];
    }
}
