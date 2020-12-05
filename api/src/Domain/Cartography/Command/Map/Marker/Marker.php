<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Libraries\State;

final class Marker
{
    private MarkerId $markerId;
    private Icon $icon;
    private Location $location;
    private Place $place;

    public function __construct(
        MarkerId $markerId,
        Icon $icon,
        Location $location,
        Place $place
    ) {
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->location = $location;
        $this->place = $place;
    }

    /**
     * @param array{markerId: string, icon: string, latitude: float, longitude: float, placeName: string, placeAddress: string, placeCategories: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['markerId', 'icon', 'latitude', 'longitude', 'placeName', 'placeAddress', 'placeCategories']))
            ->toObject(function (array $state) {
                return new self(
                    new MarkerId($state['markerId']),
                    new Icon($state['icon']),
                    new Location($state['latitude'], $state['longitude']),
                    new Place($state['placeName'], $state['placeAddress'], $state['placeCategories'])
                );
            });
    }

    /**
     * @return array{markerId: string, icon: string, latitude: float, longitude: float}
     */
    public function toArray(): array
    {
        $marker = [
            'markerId' => (string) $this->markerId,
            'icon' => (string) $this->icon,
            'addedToMap' => true,
        ];

        return $marker + $this->location->toArray() + $this->place->toArray();
    }

    public function equals(MarkerId $markerId): bool
    {
        return $this->markerId->equals($markerId);
    }
}
