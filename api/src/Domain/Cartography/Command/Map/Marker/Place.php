<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

final class Place
{
    private string $name;
    private string $address;
    /** @var string[] */
    private array $categories;

    /**
     * @param string[] $categories
     */
    public function __construct(string $name, string $address, array $categories)
    {
        $this->name = $name;
        $this->address = $address;
        $this->categories = $categories;
    }

    /**
     * @return array{placeName: string, placeAddress: string, placeCategories: string[]}
     */
    public function toArray(): array
    {
        return [
            'placeName' => $this->name,
            'placeAddress' => $this->address,
            'placeCategories' => $this->categories,
        ];
    }
}
