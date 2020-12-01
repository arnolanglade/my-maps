<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\State;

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
    ) {
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
    }

    /**
     * @param array{markerId: string, icon: string, latitude: float, longitude: float} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['markerId', 'icon', 'latitude', 'longitude']))
            ->toObject(fn (array $state) => new self($state['markerId'], $state['icon'], $state['latitude'], $state['longitude']));
    }

    /**
     * @return array{markerId: string, icon: string, latitude: float, longitude: float}
     */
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
