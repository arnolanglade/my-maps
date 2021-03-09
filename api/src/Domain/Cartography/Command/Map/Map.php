<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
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
use Safe\Exceptions\JsonException;

final class Map
{
    use EventRecorderCapabilities;

    private MapId $mapId;
    private Username $owner;
    private MapName $name;
    private Description $description;
    private CartographersAllowedToEditMap $cartographersAllowedToEditMap;
    /** @var Marker[] */
    private array $markers;

    /**
     * @param Marker ...$markers
     */
    public function __construct(
        MapId $mapId,
        Username $owner,
        MapName $name,
        Description $description,
        CartographersAllowedToEditMap $cartographersAllowedToEditMap,
        Marker ...$markers
    ) {
        $this->mapId = $mapId;
        $this->owner = $owner;
        $this->name = $name;
        $this->description = $description;
        $this->cartographersAllowedToEditMap = $cartographersAllowedToEditMap;
        $this->markers = $markers;

        $this->recordEvent(new MapCreated(
            $mapId,
            $name,
            $description,
            $cartographersAllowedToEditMap
        ));
    }

    /**
     * @param string[] $cartographerAllowedToEditMap
     */
    public static function create(
        string $mapId,
        string $cartographer,
        string $name,
        string $description,
        array $cartographerAllowedToEditMap
    ): self {
        return new self(
            new MapId($mapId),
            new Username($cartographer),
            new MapName($name),
            new Description($description),
            new CartographersAllowedToEditMap($cartographerAllowedToEditMap),
        );
    }

    /**
     * @param array{mapId: string, cartographer: string, name: string, markers: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['mapId', 'cartographer',  'description', 'name', 'cartographersAllowedToEditMap']))
            ->toObject(function (array $state) {
                $map = new self(
                    new MapId($state['mapId']),
                    new Username($state['cartographer']),
                    new MapName($state['name']),
                    new Description($state['description']),
                    new CartographersAllowedToEditMap(\Safe\json_decode($state['cartographersAllowedToEditMap'] ?? '[]')),
                    ...\array_map(
                        /* @phpstan-ignore-next-line */
                        fn (array $marker): Marker => Marker::fromState($marker),
                        \Safe\json_decode($state['markers'], true)
                    )
                );

                $map->eraseRecordedEvents();

                return $map;
            });
    }

    public function id(): MapId
    {
        return $this->mapId;
    }

    public function isEditabledBy(Username $cartographer): bool
    {
        if ($this->owner->equals($cartographer)) {
            return true;
        }

        if ($this->cartographersAllowedToEditMap->contains($cartographer)) {
            return true;
        }

        return false;
    }

    /**
     * @param string[] $cartographerAllowedToEditMap
     */
    public function edit(string $newName, string $description, array $cartographerAllowedToEditMap): void
    {
        $this->name = new MapName($newName);
        $this->description = new Description($description);
        $this->cartographersAllowedToEditMap = new CartographersAllowedToEditMap($cartographerAllowedToEditMap);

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
        string $mapboxId,
        float $latitude,
        float $longitude,
        string $name,
        string $address,
        string $description,
        string $link,
        array $categories
    ): void {
        $markerId = new MarkerId($markerId);
        $mapboxId = new MapboxId($mapboxId);
        $location = new Location($latitude, $longitude);
        $name = new MarkerName($name);
        $address = new Address($address);
        $description = new MarkerDescription($description);
        $link = new Link($link);
        $categories = MarkerCategories::fromCodes(...$categories);

        $this->markers[] = new Marker(
            $markerId,
            $mapboxId,
            $location,
            $name,
            $address,
            $description,
            $link,
            $categories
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
                $categories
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
        float $latiude,
        float $longitude,
        array $categories
    ): void {
        $markerId = new MarkerId($markerId);
        $name = new MarkerName($name);
        $address = new Address($address);
        $description = new MarkerDescription($description);
        $link = new Link($link);
        $location = new Location($latiude, $longitude);
        $categories = MarkerCategories::fromCodes(...$categories);

        $marker = \current(
            \array_filter(
                $this->markers,
                fn (Marker $marker) => $marker->equals($markerId)
            )
        );

        if (false === $marker) {
            throw new \InvalidArgumentException('The marker does not exist.');
        }

        $marker->edit($name, $address, $description, $link, $location, $categories);

        $this->recordEvent(new MarkerEditedOnMap(
            $this->mapId,
            $markerId,
            $name,
            $address,
            $description,
            $link,
            $location,
            $categories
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

    /**
     * @return array{mapId: string, cartographer: string, name: string, markers: array<int, array{markerId: string, mapboxId: string, addedToMap: bool, latitude: float, longitude: float, name: string, address: string, categories: string}>}
     */
    public function toState(): array
    {
        return [
            'mapId' => (string) $this->mapId,
            'cartographer' => (string) $this->owner,
            'name' => (string) $this->name,
            'description' => (string) $this->description,
            'cartographersAllowedToEditMap' => (string) $this->cartographersAllowedToEditMap,
            'markers' => \array_map(
                fn (Marker $marker) => $marker->toArray(),
                $this->markers
            ),
        ];
    }

    public function hasSameState(Map $map): bool
    {
        return md5(serialize([
                'mapId' => (string) $this->mapId,
                'cartographer' => (string) $this->owner,
                'name' => (string) $this->name,
                'description' => (string) $this->description,
                'cartographersAllowedToEditMap' => (string) $this->cartographersAllowedToEditMap,
                'markers' => serialize($this->markers),
            ])) === md5(serialize([
                'mapId' => (string) $map->mapId,
                'cartographer' => (string) $map->owner,
                'name' => (string) $map->name,
                'description' => (string) $map->description,
                'cartographersAllowedToEditMap' => (string) $map->cartographersAllowedToEditMap,
                'markers' => serialize($map->markers),
            ]));
    }

    public function __toString(): string
    {
        return (string) $this->name;
    }
}
