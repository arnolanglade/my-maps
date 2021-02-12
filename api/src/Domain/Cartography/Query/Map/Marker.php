<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;
use Safe\Exceptions\ArrayException;

final class Marker implements ReadModel
{
    private string $markerId;
    private string $mapboxId;
    private float $latitude;
    private float $longitude;
    private string $name;
    private string $address;
    private string $description;
    private string $link;
    /** @var array<int, array{code: string, icon: string}>} */
    private array $categories;

    /**
     * @param array<int, array{code: string, icon: string}> $categories
     */
    public function __construct(
        string $markerId,
        string $mapboxId,
        float $latitude,
        float $longitude,
        string $name,
        string $address,
        string $description,
        string $link,
        array $categories
    ) {
        $this->markerId = $markerId;
        $this->mapboxId = $mapboxId;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
        $this->name = $name;
        $this->address = $address;
        $this->description = $description;
        $this->link = $link;
        $this->categories = $categories;
    }

    /**
     * @param array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: array<int, array{code: string, icon: string}>} $state
     *
     * @throws ArrayException
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['markerId', 'mapboxId', 'latitude', 'longitude', 'name', 'address',  'description',  'link', 'categoryOrder', 'categories']))
            ->toObject(function (array $state) {
                $categoryOrder = $state['categoryOrder'];
                \Safe\usort($state['categories'], function ($category, $nextCategory) use ($categoryOrder) {
                    return \array_search($category['code'], $categoryOrder) > \array_search($nextCategory['code'], $categoryOrder) ? 1 : -1;
                });

                return new self(
                    $state['markerId'],
                    $state['mapboxId'],
                    $state['latitude'],
                    $state['longitude'],
                    $state['name'],
                    $state['address'],
                    $state['description'],
                    $state['link'],
                    $state['categories']
                );
            });
    }

    /**
     * @return array{markerId: string, mapboxId: string, latitude: float, longitude: float, name: string, address: string, categories: array<int, array{code: string, icon: string}>, addedToMap: bool, icon: string, color: string}
     */
    public function normalize(): array
    {
        $category = \current(
            \array_filter(
                $this->categories,
                fn (array $category): bool => '' !== $category['icon'],
            )
        );

        $icon = Icon::fromCode(false !== $category ? $category['icon'] : '');

        return [
            'markerId' => $this->markerId,
            'mapboxId' => $this->mapboxId,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'name' => $this->name,
            'address' => $this->address,
            'description' => $this->description,
            'link' => $this->link,
            'categories' => $this->categories,
            'addedToMap' => true,
        ] + $icon->toArray();
    }

    public function hasSameState(Marker $marker): bool
    {
        return md5(serialize($this)) === md5(serialize($marker));
    }
}
