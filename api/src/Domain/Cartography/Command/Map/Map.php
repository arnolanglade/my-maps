<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\HideOnMapAccessibleThroughLink;
use MyMaps\Domain\Cartography\Command\Map\Marker\Link;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MapboxId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerDescription;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Map implements \Stringable
{
    use EventRecorderCapabilities;

    /** @var Marker[] */
    private array $markers;

    public function __construct(
        private MapId $mapId,
        private Username $owner,
        private MapName $name,
        private Description $description,
        private CartographersAllowedToEditMap $cartographersAllowedToEditMap,
        private AccessibleThroughLink $accessibleThroughLink,
        private Tag $tag,
        /**
         * @phpstan-ignore-next-line
         *
         * @var string[]
         */
        private array $mapGallery = [],
        Marker ...$markers
    ) {
        $this->markers = $markers;
    }

    /**
     * @param string[] $cartographerAllowedToEditMap
     */
    public static function whatever(
        string $mapId = 'e9a01a8a-9d40-476e-a946-06b159cd484a',
        string $addedBy = 'Pepito',
        string $name = 'Bons plans sur Nantes',
        string $description = 'Ma vie sur Nantes',
        array $cartographerAllowedToEditMap = ['Arnaud'],
        bool $accessibleThroughLink = false,
        string $tag = 'city',
        Marker ...$markers
    ): self {
        $map = new self(
            new MapId($mapId),
            new Username($addedBy),
            new MapName($name),
            new Description($description),
            new CartographersAllowedToEditMap($cartographerAllowedToEditMap),
            new AccessibleThroughLink($accessibleThroughLink),
            new Tag($tag),
            [],
            ...\array_values($markers),
        );

        $map->eraseRecordedEvents();

        return $map;
    }

    /**
     * @param array{mapId: string, addedBy: string, name: string, markers: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State(
                $state,
                [
                    'mapId',
                    'owner',
                    'description',
                    'name',
                    'cartographersAllowedToEditMap',
                    'accessibleThroughLink',
                    'tag',
                ]
            ))->toObject(function (array $state) {
                try {
                    /** @var string[] $cartographersAllowedToEditMap */
                    $cartographersAllowedToEditMap = \Safe\json_decode($state['cartographersAllowedToEditMap'] ?? '[]');
                } catch (\Throwable) {
                    $cartographersAllowedToEditMap = [];
                }

                try {
                    $markers = \Safe\json_decode($state['markers'], true);
                } catch (\Throwable) {
                    $markers = [];
                }

                return new self(
                    new MapId($state['mapId']),
                    new Username($state['owner']),
                    new MapName($state['name']),
                    new Description($state['description']),
                    new CartographersAllowedToEditMap($cartographersAllowedToEditMap),
                    new AccessibleThroughLink($state['accessibleThroughLink']),
                    new Tag($state['tag']),
                    [],
                    ...\array_map(
                        /* @phpstan-ignore-next-line */
                        fn (array $marker): Marker => Marker::fromState($marker),
                        /* @phpstan-ignore-next-line */
                        $markers
                    )
                );
            });
    }

    /**
     * @param string[] $cartographerAllowedToEditMap
     */
    public static function create(
        string $mapId,
        string $addedBy,
        string $name,
        string $description,
        array $cartographerAllowedToEditMap,
        bool $accessibleThroughLink,
        string $tag,
    ): self {
        $map = new self(
            $mapId = new MapId($mapId),
            $addedBy = new Username($addedBy),
            $name = new MapName($name),
            $description = new Description($description),
            $cartographerAllowedToEditMap = new CartographersAllowedToEditMap($cartographerAllowedToEditMap),
            $accessibleThroughLink = new AccessibleThroughLink($accessibleThroughLink),
            $tag = new Tag($tag),
        );

        $map->recordEvent(new MapCreated(
            $mapId,
            $addedBy,
            $name,
            $description,
            $cartographerAllowedToEditMap,
            $accessibleThroughLink,
            $tag,
        ));

        return $map;
    }

    public function id(): MapId
    {
        return $this->mapId;
    }

    /**
     * @param string[] $cartographerAllowedToEditMap
     */
    public function edit(
        string $newName,
        string $description,
        array $cartographerAllowedToEditMap,
        bool $accessibleThroughLink,
        string $tag,
    ): void {
        $this->name = new MapName($newName);
        $this->description = new Description($description);
        $this->cartographersAllowedToEditMap = new CartographersAllowedToEditMap($cartographerAllowedToEditMap);
        $this->tag = new Tag($tag);
        $this->accessibleThroughLink = new AccessibleThroughLink($accessibleThroughLink);

        $this->recordEvent(new MapEdited(
            $this->mapId,
            $this->name,
            $this->description,
            $this->cartographersAllowedToEditMap
        ));
    }

    /**
     * @param string[] $categories
     */
    public function addMarker(
        string $markerId,
        string $addedBy,
        string $mapboxId,
        float $latitude,
        float $longitude,
        string $name,
        string $address,
        string $description,
        string $link,
        array $categories,
        bool $hideOnMapAccessibleThroughLink,
        string $addedAt,
    ): void {
        $markerId = new MarkerId($markerId);
        $mapboxId = new MapboxId($mapboxId);
        $addedBy = new Username($addedBy);
        $location = new Location($latitude, $longitude);
        $name = new MarkerName($name);
        $address = new Address($address);
        $description = new MarkerDescription($description);
        $link = new Link($link);
        $categories = MarkerCategories::fromCodes(...$categories);
        $hideOnMapAccessibleThroughLink = new HideOnMapAccessibleThroughLink($hideOnMapAccessibleThroughLink);
        $addedAt = new \Safe\DateTimeImmutable($addedAt);

        $this->markers[] = new Marker(
            $markerId,
            $mapboxId,
            $addedBy,
            $location,
            $name,
            $address,
            $description,
            $link,
            $categories,
            $hideOnMapAccessibleThroughLink,
            [],
            $addedAt,
        );

        $this->recordEvent(
            new MarkerAddedToMap(
                $this->mapId,
                $markerId,
                $mapboxId,
                $name,
                $address,
                $description,
                $link,
                $location,
                $categories,
                $hideOnMapAccessibleThroughLink,
            )
        );
    }

    /**
     * @param string[] $categories
     */
    public function editMarker(
        string $markerId,
        string $name,
        string $address,
        string $description,
        string $link,
        float $latitude,
        float $longitude,
        array $categories,
        bool $hideOnMapAccessibleThroughLink,
    ): void {
        $markerId = new MarkerId($markerId);
        $name = new MarkerName($name);
        $address = new Address($address);
        $description = new MarkerDescription($description);
        $link = new Link($link);
        $location = new Location($latitude, $longitude);
        $categories = MarkerCategories::fromCodes(...$categories);
        $hideOnMapAccessibleThroughLink = new HideOnMapAccessibleThroughLink($hideOnMapAccessibleThroughLink);

        $marker = $this->getMarkerById($markerId);

        $marker->edit(
            $name,
            $address,
            $description,
            $link,
            $location,
            $categories,
            $hideOnMapAccessibleThroughLink,
        );

        $this->recordEvent(new MarkerEditedOnMap(
            $this->mapId,
            $markerId,
            $name,
            $address,
            $description,
            $link,
            $location,
            $categories,
            $hideOnMapAccessibleThroughLink,
        ));
    }

    public function deleteMarker(MarkerId $markerId): void
    {
        $this->markers = \array_filter(
            $this->markers,
            fn (Marker $marker) => !$marker->equals($markerId)
        );

        $this->recordEvent(new MarkerDeletedFromMap($this->mapId, $markerId));
    }

    public function hasMarker(MarkerId $markerId): bool
    {
        $foundMarker = \array_filter(
            $this->markers,
            fn (Marker $marker) => $marker->equals($markerId)
        );

        return 1 === \count($foundMarker);
    }

    public function isEditableBy(Username $addedBy): bool
    {
        if ($this->owner->equals($addedBy)) {
            return true;
        }

        if ($this->cartographersAllowedToEditMap->contains($addedBy)) {
            return true;
        }

        return false;
    }

    public function addAssetsToMapGallery(string $assetId): void
    {
        $this->mapGallery[] = $assetId;
    }

    /**
     * @param string[] $assets
     */
    public function associateAssetsToMarker(string $markerId, array $assets): void
    {
        $marker = $this->getMarkerById(new MarkerId($markerId));
        $marker->addAssetsToMarkerGallery($assets);
    }

    /**
     * @return array{mapId: string, owner: string, name: string, markers: array<int, array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: string}>}
     */
    public function toState(): array
    {
        return [
            'mapId' => (string) $this->mapId,
            'owner' => (string) $this->owner,
            'name' => (string) $this->name,
            'description' => (string) $this->description,
            'cartographersAllowedToEditMap' => (string) $this->cartographersAllowedToEditMap,
            'accessibleThroughLink' => $this->accessibleThroughLink->toState(),
            'tag' => $this->tag->toState(),
            'markerCategories' => $this->toMarkerCategoriesState(),
            'markers' => \array_map(
                fn (Marker $marker) => $marker->toArray(),
                $this->markers
            ),
        ];
    }

    public function hasSameState(Map $map): bool
    {
        return
            $this->mapId == $map->mapId &&
            $this->owner == $map->owner &&
            $this->name == $map->name &&
            $this->description == $map->description &&
            $this->tag == $map->tag &&
            $this->cartographersAllowedToEditMap == $map->cartographersAllowedToEditMap &&
            $this->accessibleThroughLink == $map->accessibleThroughLink &&
            $this->markers == $map->markers
       ;
    }

    public function __toString(): string
    {
        return (string) $this->name;
    }

    private function toMarkerCategoriesState(): string
    {
        $markerCategories = \array_reduce(
            $this->markers,
            fn (array $markerCategories, Marker $marker) => \array_values(
                \array_unique([
                    ...$marker->markerCategoriesCode(),
                    ...$markerCategories,
                ])
            ),
            [],
        );

        return '{'.implode(',', $markerCategories).'}';
    }

    private function getMarkerById(MarkerId $markerId): Marker
    {
        $marker = \current(
            \array_filter(
                $this->markers,
                fn (Marker $marker) => $marker->equals($markerId)
            )
        );

        if (false === $marker) {
            throw new \InvalidArgumentException('The marker does not exist.');
        }

        return $marker;
    }
}
