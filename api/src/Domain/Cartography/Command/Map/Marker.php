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
    ) {
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
    }
}
