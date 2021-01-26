<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Domain\Cartography\Query\Category\Category;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Marker implements ReadModel
{
    private string $markerId;
    private string $mapboxId;
    private float $latitude;
    private float $longitude;
    private string $name;
    private string $address;
    /** @var string[] */
    private array $categories;

    /**
     * @param string[] $categories
     */
    public function __construct(
        string $markerId,
        string $mapboxId,
        float $latitude,
        float $longitude,
        string $name,
        string $address,
        array $categories
    ) {
        $this->markerId = $markerId;
        $this->mapboxId = $mapboxId;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
        $this->name = $name;
        $this->address = $address;
        $this->categories = $categories;
    }

    /**
     * @param array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: array<int, array{code: string, icon: string}>} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['markerId', 'mapboxId', 'latitude', 'longitude', 'name', 'address',  'categories']))
            ->toObject(function (array $state) {
                return new self(
                    $state['markerId'],
                    $state['mapboxId'],
                    $state['latitude'],
                    $state['longitude'],
                    $state['name'],
                    $state['address'],
                    $state['categories']
                );
            });
    }

    /**
     * @return array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: array<int, array{code: string, icon: string}>, addedToMap: bool, icon: string, color: string}
     */
    public function normalize(): array
    {
        $icon = Icon::fromCategoryCodes($this->categories);

        return [
            'markerId' => $this->markerId,
            'mapboxId' => $this->mapboxId,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'name' => $this->name,
            'address' => $this->address,
            'categories' => \array_map(
                fn (string $category): array => Category::fromCode($category)->normalize(),
                $this->categories
            ),
            'addedToMap' => true,
        ] + $icon->toArray();
    }

    public function hasSameState(Marker $marker): bool
    {
        return md5(serialize($this)) === md5(serialize($marker));
    }
}
