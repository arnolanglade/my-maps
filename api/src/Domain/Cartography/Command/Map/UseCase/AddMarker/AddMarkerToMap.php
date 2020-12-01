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
    private string $username;
    /** @MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule\Superficial\MapShouldExist() */
    private string $mapId;
    private string $markerId;
    private string $icon;
    private float $latitude;
    private float $longitude;

    public function __construct(
        string $username,
        string $mapId,
        string $markerId,
        string $icon,
        float $latitude,
        float $longitude
    ) {
        $this->username = $username;
        $this->mapId = $mapId;
        $this->markerId = $markerId;
        $this->icon = $icon;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
    }

    public function username(): string
    {
        return $this->username;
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
}
