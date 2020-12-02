<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"AddMarkerToMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\OnlyMapOwnerCanAddMarkerOnMap(groups={"Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial\MarkerShouldNotBeAddedToMap()
 * @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial\MarkerLocationShouldBeValid", "validate"})
 */
final class AddMarkerToMap implements Command
{
    public string $cartographer;
    /** @MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial\MapShouldExist() */
    private string $mapId;
    private string $markerId;
    private string $icon;
    private float $latitude;
    private float $longitude;
    private string $placeName;
    private string $placeAddress;
    /** @var string[] */
    private array $placeCategories;

    /**
     * @param string[] $placeCategories
     */
    public function __construct(
        string $mapId,
        string $markerId,
        string $icon,
        float $latitude,
        float $longitude,
        string $placeName,
        string $placeAddress,
        array $placeCategories,
        string $cartographer = ''
    ) {
        $this->cartographer = $cartographer;
        $this->mapId = $mapId;
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
        $this->placeName = $placeName;
        $this->placeAddress = $placeAddress;
        $this->placeCategories = $placeCategories;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function icon(): string
    {
        return $this->icon;
    }

    public function markerId(): string
    {
        return $this->markerId;
    }

    public function latitude(): float
    {
        return $this->latitude;
    }

    public function longitude(): float
    {
        return $this->longitude;
    }

    public function placeName(): string
    {
        return $this->placeName;
    }

    public function placeAddress(): string
    {
        return $this->placeAddress;
    }

    /**
     * @return string[]
     */
    public function placeCategories(): array
    {
        return $this->placeCategories;
    }
}
