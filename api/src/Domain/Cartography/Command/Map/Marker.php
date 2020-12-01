<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Icon;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Libraries\State;

final class Marker
{
    private MarkerId $markerId;
    private Icon $icon;
    private Location $location;

    public function __construct(
        MarkerId $markerId,
        Icon $icon,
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
                    new MarkerId($state['markerId']),
                    new Icon($state['icon']),
                    new Location($state['latitude'], $state['longitude'])
                );
            });
    }

    /**
     * @return array{markerId: string, icon: string, latitude: float, longitude: float}
     */
    public function toArray(): array
    {
        return [
            'markerId' => (string) $this->markerId,
            'icon' => (string) $this->icon,
        ] + $this->location->toArray();
    }

    public function equals(MarkerId $markerId): bool
    {
        return $this->markerId->equals($markerId);
    }
}
