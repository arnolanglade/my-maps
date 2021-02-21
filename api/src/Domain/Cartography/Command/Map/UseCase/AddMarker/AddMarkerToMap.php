<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"AddMarkerToMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups={"Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\MarkerShouldNotBeAddedToMap()
 * @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MarkerLocationShouldBeValid", "validate"})
 */
final class AddMarkerToMap implements Command
{
    public string $cartographer;
    public string $markerId;
    /** @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\MapShouldExist() */
    private string $mapId;
    private string $mapboxId;
    private float $latitude;
    private float $longitude;
    private string $name;
    private string $address;
    /** @var string[] */
    private array $categories;
    private string $description;
    private string $link;

    /**
     * @param string[] $categories
     */
    public function __construct(
        string $mapId,
        string $markerId = '',
        float $latitude,
        float $longitude,
        string $name,
        string $address,
        string $description,
        string $link,
        array $categories,
        string $mapboxId,
        string $cartographer = ''
    ) {
        $this->cartographer = $cartographer;
        $this->mapId = $mapId;
        $this->mapboxId = $mapboxId;
        $this->markerId = $markerId;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
        $this->name = $name;
        $this->address = $address;
        $this->description = $description;
        $this->link = $link;
        $this->categories = $categories;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function markerId(): string
    {
        return $this->markerId;
    }

    public function mapboxId(): string
    {
        return $this->mapboxId;
    }

    public function latitude(): float
    {
        return $this->latitude;
    }

    public function longitude(): float
    {
        return $this->longitude;
    }

    public function name(): string
    {
        return $this->name;
    }

    public function address(): string
    {
        return $this->address;
    }

    public function description(): string
    {
        return $this->description;
    }

    public function link(): string
    {
        return $this->link;
    }

    /**
     * @return string[]
     */
    public function categories(): array
    {
        return $this->categories;
    }
}
