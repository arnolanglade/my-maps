<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;

final class MarkerList
{
    /** @var Marker[] */
    private array $markers;

    public function __construct(Marker ...$markers)
    {
        $this->markers = $markers;
    }

    public static function empty(): self
    {
        return new MarkerList();
    }

    public function add(Marker $marker): self
    {
        return new MarkerList($marker, ...$this->markers);
    }

    public function getById(MarkerId $markerId): Marker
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

    public function has(MarkerId $markerId): bool
    {
        $foundMarker = \array_filter(
            $this->markers,
            fn (Marker $marker) => $marker->equals($markerId)
        );

        return 1 === \count($foundMarker);
    }

    public function remove(MarkerId $markerId): self
    {
        return new self(
            ...\array_filter(
                $this->markers,
                fn (Marker $marker) => !$marker->equals($markerId)
            )
        );
    }

    /**
     * @return string[]
     */
    public function getMarkerCategoryCodes(): array
    {
        return \array_reduce(
            $this->markers,
            fn (array $markerCategories, Marker $marker) => \array_values(
                \array_unique([
                    ...$marker->markerCategoriesCode(),
                    ...$markerCategories,
                ])
            ),
            [],
        );
    }

    /**
     * @return array<int, array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: string, markerGallery: string}>
     */
    public function toState(): array
    {
        return \array_map(
            fn (Marker $marker) => $marker->toArray(),
            $this->markers
        );
    }
}
