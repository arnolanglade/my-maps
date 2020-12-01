<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Libraries\State;

final class Marker
{
    private string $markerId;
    private string $icon;
    private Location $location;

    public function __construct(
        string $markerId,
        string $icon,
        Location $location
    ) {
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->location = $location;
    }

    /**
     * @param array{markerId: string, icon: string, latitude: float, longitude: float} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['markerId', 'icon', 'latitude', 'longitude']))
            ->toObject(function (array $state) {
                return new self(
                    $state['markerId'],
                    $state['icon'],
                    new Location($state['latitude'], $state['longitude'])
                );
            });
    }

    /**
     * @return array{markerId: string, icon: string, latitude: float, longitude: float}
     */
    public function toArray()
    {
        return [
            'markerId' => $this->markerId,
            'icon' => $this->icon,
        ] + $this->location->toArray();
    }
}
