<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Libraries\State;

final class Marker
{
    private MarkerId $markerId;
    private Icon $icon;
    private Location $location;
    private Name $name;
    private Address $address;
    private MarkerCategories $categories;

    public function __construct(
        MarkerId $markerId,
        Icon $icon,
        Location $location,
        Name $name,
        Address $address,
        MarkerCategories $categories
    ) {
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->location = $location;
        $this->name = $name;
        $this->address = $address;
        $this->categories = $categories;
    }

    /**
     * @param array{markerId: string, icon: string, latitude: float, longitude: float, name: string, address: string, categories: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['markerId', 'icon', 'latitude', 'longitude', 'name', 'address', 'categories']))
            ->toObject(function (array $state) {
                return new self(
                    new MarkerId($state['markerId']),
                    new Icon($state['icon']),
                    new Location($state['latitude'], $state['longitude']),
                    new Name($state['name']),
                    new Address($state['address']),
                    MarkerCategories::fromCodes(...$state['categories'])
                );
            });
    }

    /**
     * @return array{markerId: string, icon: string, addedToMap: bool, latitude: float, longitude: float, name: string, address: string, categories: string}
     */
    public function toArray(): array
    {
        $marker = [
            'markerId' => (string) $this->markerId,
            'icon' => (string) $this->icon,
            'addedToMap' => true,
        ];

        return $marker + $this->location->toArray() + [
            'name' => (string) $this->name,
            'address' => (string) $this->address,
            'categories' => '{'.implode(',', $this->categories->toArray()).'}',
        ];
    }

    public function equals(MarkerId $markerId): bool
    {
        return $this->markerId->equals($markerId);
    }
}
