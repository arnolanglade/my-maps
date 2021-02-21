<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"EditMarkerOnMap", "Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker\ValidationRule\MarkerShouldBeAddedToMap(groups={"Business"})
 * @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups={"Business"})
 * @Assert\Callback({"MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MarkerLocationShouldBeValid", "validate"})
 */
final class EditMarkerOnMap implements Command
{
    public string $cartographer;
    /** @MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\MapShouldExist() */
    private string $mapId;
    private string $markerId;
    private string $name;
    private string $address;
    private float $latitude;
    private float $longitude;
    /** @var string[] */
    private array $categories;
    private string $description;
    private string $link;

    /**
     * @param string[] $categories
     */
    public function __construct(
        string $mapId,
        string $markerId,
        string $name,
        string $address,
        string $description,
        string $link,
        float $latitude,
        float $longitude,
        array $categories,
        string $cartographer = ''
    ) {
        $this->cartographer = $cartographer;
        $this->mapId = $mapId;
        $this->markerId = $markerId;
        $this->name = $name;
        $this->address = $address;
        $this->description = $description;
        $this->link = $link;
        $this->latitude = $latitude;
        $this->longitude = $longitude;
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

    public function latitude(): float
    {
        return $this->latitude;
    }

    public function longitude(): float
    {
        return $this->longitude;
    }

    /**
     * @return string[]
     */
    public function categories(): array
    {
        return $this->categories;
    }
}
