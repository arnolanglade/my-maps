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
        string $markerId,
        string $mapboxId,
        string $addedBy,
        float $latitude,
        float $longitude,
        string $name,
        string $address,
        string $description,
        string $link,
        array $categories,
        bool $hideOnMapAccessibleThroughLink,
        array $markerGallery,
        string $addedAt,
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
    public function toArray(): array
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
