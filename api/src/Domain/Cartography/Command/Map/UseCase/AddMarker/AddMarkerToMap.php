<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker;

use MyMaps\Domain\Cartography\Command\Map\UseCase\AddMarker\ValidationRule as MarkerValidationRule;
use MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['AddMarkerToMap', 'Business'])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
#[MarkerValidationRule\MarkerShouldNotBeAddedTwiceToMap(groups: ['Business'])]
#[Assert\Callback(["MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MarkerLocationShouldBeValid", 'validate'])]
final class AddMarkerToMap implements Command
{
    /**
     * @param string[] $categories
     */
    public function __construct(
        #[ValidationRule\MapShouldExist]
        private string $mapId,
        public string $markerId,
        private float $latitude,
        private float $longitude,
        private string $name,
        private string $address,
        private string $description,
        private string $link,
        private array $categories,
        private string $mapboxId,
        private string $cartographer,
        private bool $hideOnMapAccessibleThroughLink,
    ) {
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

    public function hideOnMapAccessibleThroughLink(): bool
    {
        return $this->hideOnMapAccessibleThroughLink;
    }
}
