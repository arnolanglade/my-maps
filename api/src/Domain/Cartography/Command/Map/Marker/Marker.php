<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Libraries\State;

final class Marker
{
    private MarkerId $markerId;
    private Location $location;
    private MarkerName $name;
    private Address $address;
    private MarkerCategories $categories;
    private MapboxId $mapboxId;
    private MarkerDescription $description;
    private Link $link;

    public function __construct(
        MarkerId $markerId,
        MapboxId $mapboxId,
        Location $location,
        MarkerName $name,
        Address $address,
        MarkerDescription $markerDescription,
        Link $link,
        MarkerCategories $categories
    ) {
        $this->markerId = $markerId;
        $this->mapboxId = $mapboxId;
        $this->location = $location;
        $this->name = $name;
        $this->address = $address;
        $this->description = $markerDescription;
        $this->categories = $categories;
        $this->link = $link;
    }

    /**
     * @param array{markerId: string, mapboxId: string, addedToMap: bool, latitude: float, longitude: float, name: string, address: string, categories: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['markerId', 'mapboxId', 'latitude', 'longitude', 'name', 'address', 'description', 'link', 'categories']))
            ->toObject(function (array $state) {
                return new self(
                    new MarkerId($state['markerId']),
                    new MapboxId($state['mapboxId']),
                    new Location($state['latitude'], $state['longitude']),
                    new MarkerName($state['name']),
                    new Address($state['address']),
                    new MarkerDescription($state['description']),
                    new Link($state['link']),
                    MarkerCategories::fromCodes(...$state['categories'])
                );
            });
    }

    public function edit(
        MarkerName $name,
        Address $address,
        MarkerDescription $description,
        Link $link,
        Location $location,
        MarkerCategories $categories
    ): void {
        $this->name = $name;
        $this->address = $address;
        $this->description = $description;
        $this->link = $link;
        $this->location = $location;
        $this->categories = $categories;
    }

    /**
     * @return array{markerId: string, mapboxId: string, addedToMap: bool, latitude: float, longitude: float, name: string, address: string, categories: string}
     */
    public function toArray(): array
    {
        $marker = [
            'markerId' => (string) $this->markerId,
            'mapboxId' => (string) $this->mapboxId,
            'addedToMap' => true,
        ];

        return $marker + $this->location->toArray() + [
            'name' => (string) $this->name,
            'address' => (string) $this->address,
            'description' => (string) $this->description,
            'link' => (string) $this->link,
            'categories' => '{'.implode(',', $this->categories->toArray()).'}',
        ];
    }

    public function equals(MarkerId $markerId): bool
    {
        return $this->markerId->equals($markerId);
    }

    public function hasSameState(Marker $marker): bool
    {
        return md5(serialize($this)) === md5(serialize($marker));
    }
}
