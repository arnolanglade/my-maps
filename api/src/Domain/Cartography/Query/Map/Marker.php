<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Map;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;
use Safe\Exceptions\ArrayException;

final class Marker implements ReadModel
{
    /**
     * @param string[] $categories
     */
    public function __construct(
        private string $markerId,
        private string $mapboxId,
        private float $latitude,
        private float $longitude,
        private string $name,
        private string $address,
        private string $description,
        private string $link,
        private array $categories,
        private bool $hideOnMapAccessibleThroughLink,
        private string $addedAt,
        /** @var string[] */
        private array $markerGallery,
        /** @var array<string, array<string, array{ preview: string, thumbnail: string, width: int, height: int}>> */
        private array $assetGallery,
    ) {
    }

    /**
     * @param array{
     *      markerId: string,
     *      mapboxId: string,
     *      latitude: float,
     *      longitude: float,
     *      name: string,
     *      address: string,
     *      description: string,
     *      link: string,
     *      categories: string[],
     *      markerGallery: string[],
     *      hideOnMapAccessibleThroughLink: bool,
     *      addedAt: string,
     *      assetGallery: array<string, array<string, array{ preview: string, thumbnail: string, width: int, height: int}>>
     * } $state
     *
     * @throws ArrayException
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State(
            $state,
            [
                'markerId',
                'mapboxId',
                'latitude',
                'longitude',
                'name',
                'address',
                'description',
                'link',
                'categoryOrder',
                'categories',
                'hideOnMapAccessibleThroughLink',
                'addedAt',
                'markerGallery',
                'assetGallery',
            ]
        ))
            ->toObject(function (array $state) {
                $categoryOrder = $state['categoryOrder'];
                \Safe\usort($state['categories'], function ($category, $nextCategory) use ($categoryOrder) {
                    return \array_search($category, $categoryOrder) > \array_search($nextCategory, $categoryOrder) ? 1 : -1;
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
                    $state['categories'],
                    $state['hideOnMapAccessibleThroughLink'],
                    $state['addedAt'],
                    $state['markerGallery'],
                    $state['assetGallery'],
                );
            });
    }

    /**
     * @return array{
     *     markerId: string,
     *     mapboxId: string,
     *     latitude: float,
     *     longitude: float,
     *     name: string,
     *     address: string,
     *     description: string,
     *     link: string,
     *     hideOnMapAccessibleThroughLink: bool,
     *     addedAt: string,
     *     categories: string[],
     *     markerGallery: array<int, array{assetId: string, preview: string, thumbnail: string, width: int, height: int}>
     * }
     */
    public function normalize(): array
    {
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
            'hideOnMapAccessibleThroughLink' => $this->hideOnMapAccessibleThroughLink,
            'addedAt' => $this->addedAt,
            'markerGallery' => array_map(
                function (string $assetId) {
                    return [
                        'assetId' => $assetId,
                        'preview' => $this->assetGallery[$this->markerId][$assetId]['preview'],
                        'thumbnail' => $this->assetGallery[$this->markerId][$assetId]['thumbnail'],
                        'width' => $this->assetGallery[$this->markerId][$assetId]['width'],
                        'height' => $this->assetGallery[$this->markerId][$assetId]['height'],
                    ];
                },
                $this->markerGallery
            ),
        ];
    }

    public function hasSameState(Marker $marker): bool
    {
        return $this == $marker;
    }
}
