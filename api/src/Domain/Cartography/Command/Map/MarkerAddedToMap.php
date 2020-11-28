<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Libraries\MessageBus\Command\Event;

final class MarkerAddedToMap implements Event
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

    public function markerId(): string
    {
        return $this->markerId;
    }

    public function icon(): string
    {
        return $this->icon;
    }

    public function latitude(): float
    {
        return $this->latitude;
    }

    public function longitude(): float
    {
        return $this->longitude;
    }
}
