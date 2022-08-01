<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Libraries\State;

final class Marker
{
    public function __construct(
        private MarkerId $markerId,
        private MapboxId $mapboxId,
        private Username $addedBy,
        private Location $location,
        private MarkerName $name,
        private Address $address,
        private MarkerDescription $description,
        private Link $link,
        private MarkerCategories $categories,
        private HideOnMapAccessibleThroughLink $hideOnMapAccessibleThroughLink,
        /** @var string[] */
        private array $markerGallery,
        private \DateTimeImmutable $addedAt,
    ) {
    }

    /**
     * @param string[] $categories
     * @param string[] $markerGallery
     */
    public static function whatever(
        string $markerId = 'bcb56835-7753-4e6f-acb1-9e3d68fc3247',
        string $mapboxId = 'poi.21344567',
        string $addedBy = 'arn0',
        float $latitude = 23.252353245,
        float $longitude = 43.5432563457,
        string $name = 'marker name',
        string $address = 'marker address',
        string $description = 'marker description',
        string $link = 'http://url.com',
        array $categories = ['cat1', 'cat2'],
        bool $hideOnMapAccessibleThroughLink = false,
        array $markerGallery = ['fe636f43-a6aa-4b74-a1d4-fd9935403aaf'],
        string $addedAt = '2021-11-06 14:33:03.262470+0000',
    ): self {
        return new self(
            new MarkerId($markerId),
            new MapboxId($mapboxId),
            new Username($addedBy),
            new Location($latitude, $longitude),
            new MarkerName($name),
            new Address($address),
            new MarkerDescription($description),
            new Link($link),
            MarkerCategories::fromCodes(...$categories),
            new HideOnMapAccessibleThroughLink($hideOnMapAccessibleThroughLink),
            $markerGallery,
            new \Safe\DateTimeImmutable($addedAt),
        );
    }

    /**
     * @param array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State(
            $state,
            [
                'markerId',
                'mapboxId',
                'addedBy',
                'latitude',
                'longitude',
                'name',
                'address',
                'description',
                'link',
                'categories',
                'hideOnMapAccessibleThroughLink',
                'markerGallery',
                'addedAt',
            ]
        ))
            ->toObject(function (array $state) {
                return new self(
                    new MarkerId($state['markerId']),
                    new MapboxId($state['mapboxId']),
                    new Username($state['addedBy']),
                    new Location($state['latitude'], $state['longitude']),
                    new MarkerName($state['name']),
                    new Address($state['address']),
                    new MarkerDescription($state['description']),
                    new Link($state['link']),
                    MarkerCategories::fromCodes(...$state['categories']),
                    new HideOnMapAccessibleThroughLink($state['hideOnMapAccessibleThroughLink']),
                    $state['markerGallery'],
                    new \Safe\DateTimeImmutable($state['addedAt']),
                );
            });
    }

    public function edit(
        MarkerName $name,
        Address $address,
        MarkerDescription $description,
        Link $link,
        Location $location,
        MarkerCategories $categories,
        HideOnMapAccessibleThroughLink $hideOnMapAccessibleThroughLink,
    ): void {
        $this->name = $name;
        $this->address = $address;
        $this->description = $description;
        $this->link = $link;
        $this->location = $location;
        $this->categories = $categories;
        $this->hideOnMapAccessibleThroughLink = $hideOnMapAccessibleThroughLink;
    }

    /**
     * @param string[] $assets
     */
    public function addAssetsToMarkerGallery(array $assets): void
    {
        $this->markerGallery = $assets;
    }

    /**
     * @return array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: string, markerGallery: string}
     */
    public function toState(): array
    {
        $marker = [
            'markerId' => (string) $this->markerId,
            'mapboxId' => (string) $this->mapboxId,
        ];

        return $marker + $this->location->toArray() + [
            'name' => (string) $this->name,
            'address' => (string) $this->address,
            'description' => (string) $this->description,
            'link' => (string) $this->link,
            'categories' => '{'.implode(',', $this->categories->toArray()).'}',
            'addedBy' => (string) $this->addedBy,
            'hideOnMapAccessibleThroughLink' => $this->hideOnMapAccessibleThroughLink->toState(),
            'addedAt' => $this->addedAt->format('Y-m-d H:i:s.uO'),
            'markerGallery' => '{'.implode(',', $this->markerGallery).'}',
        ];
    }

    /**
     * @return string[]
     */
    public function markerCategoriesCode(): array
    {
        return $this->categories->toArray();
    }

    public function equals(MarkerId $markerId): bool
    {
        return $this->markerId->equals($markerId);
    }

    public function hasSameState(Marker $marker): bool
    {
        return $this == $marker;
    }
}
