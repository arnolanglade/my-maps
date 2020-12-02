<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class Location
{
    private float $longitude;
    private float $latitude;

    /**
     * @throws \OutOfRangeException
     */
    public function __construct(float $latitude, float $longitude)
    {
        if (90 < $latitude || -90 > $latitude) {
            throw new \OutOfRangeException('The latitude must be between -90 and 90');
        }

        if (180 < $longitude || -180 > $longitude) {
            throw new \OutOfRangeException('The latitude must be between -180 and 180');
        }

        $this->longitude = $longitude;
        $this->latitude = $latitude;
    }

    /**
     * @return array{latitude: float, longitude: float}
     */
    public function toArray(): array
    {
        return [
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
        ];
    }
}
