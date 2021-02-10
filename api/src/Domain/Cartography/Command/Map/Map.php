<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\Marker\Address;
use MyMaps\Domain\Cartography\Command\Map\Marker\Location;
use MyMaps\Domain\Cartography\Command\Map\Marker\MapboxId;
use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerCategories;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerName;
use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Map
{
    use EventRecorderCapabilities;

    private MapId $mapId;
    private Username $cartographer;
    private MapName $name;
    private Description $description;
    /** @var Marker[] */
    private array $markers;

    /**
     * @param Marker ...$markers
     */
    public function __construct(
        MapId $mapId,
        Username $cartographer,
        MapName $name,
        Description $description,
        Marker ...$markers
    ) {
        $this->mapId = $mapId;
        $this->cartographer = $cartographer;
        $this->description = $description;
        $this->name = $name;
        $this->markers = $markers;

        $this->recordEvent(new MapCreated($mapId, $name, $description));
    }

    public static function create(
        string $mapId,
        string $cartographer,
        string $name,
        string $description
    ): self {
        return new self(
            new MapId($mapId),
            new Username($cartographer),
            new MapName($name),
            new Description($description)
        );
    }

    /**
     * @param array{mapId: string, cartographer: string, name: string, markers: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['mapId', 'cartographer',  'description', 'name']))
            ->toObject(function (array $state) {
                $map = new self(
                    new MapId($state['mapId']),
                    new Username($state['cartographer']),
                    new MapName($state['name']),
                    new Description($state['description']),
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

    public function isOwnedBy(Username $cartographer): bool
    {
        return $this->cartographer->equals($cartographer);
    }

    public function edit(string $newName, string $description): void
    {
        $this->name = new MapName($newName);
        $this->description = new Description($description);

        $this->recordEvent(new MapEdited($this->mapId, $this->name, $this->description));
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
        array $categories
    ): void {
        $markerId = new MarkerId($markerId);
        $mapboxId = new MapboxId($mapboxId);
        $location = new Location($latitude, $longitude);
        $name = new MarkerName($name);
        $address = new Address($address);
        $categories = MarkerCategories::fromCodes(...$categories);

        $this->markers[] = new Marker(
            $markerId,
            $mapboxId,
            $location,
            $name,
            $address,
            $categories
        );

        $this->recordEvent(
            new MarkerAddedToMap(
                $markerId,
                $location,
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
        float $latiude,
        float $longitude,
        array $categories
    ): void {
        $markerId = new MarkerId($markerId);
        $name = new MarkerName($name);
        $address = new Address($address);
        $localization = new Location($latiude, $longitude);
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

        $marker->edit($name, $address, $localization, $categories);

        $this->recordEvent(new MarkerEditedOnMap(
            $this->mapId,
            $markerId,
            $name,
            $address,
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
            'cartographer' => (string) $this->cartographer,
            'name' => (string) $this->name,
            'description' => (string) $this->description,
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
                'cartographer' => (string) $this->cartographer,
                'name' => (string) $this->name,
                'description' => (string) $this->description,
                'markers' => serialize($this->markers),
            ])) === md5(serialize([
                'mapId' => (string) $map->mapId,
                'cartographer' => (string) $map->cartographer,
                'name' => (string) $map->name,
                'description' => (string) $map->description,
                'markers' => serialize($map->markers),
            ]));
    }

    public function __toString(): string
    {
        return (string) $this->name;
    }
}
