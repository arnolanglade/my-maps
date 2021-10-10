<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker;

use MyMaps\Domain\Cartography\Command\Map\UseCase\EditMarker\ValidationRule as MarkerValidationRule;
use MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['EditMarkerOnMap', 'Business'])]
#[Assert\Callback(["MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MarkerLocationShouldBeValid", 'validate'])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
#[MarkerValidationRule\MarkerShouldBeAddedToMap(groups: ['Business'])]
final class EditMarkerOnMap implements Command
{
    /**
     * @param string[] $categories
     */
    public function __construct(
        #[ValidationRule\MapShouldExist]
        private string $mapId,
        private string $markerId,
        private string $name,
        private string $address,
        private string $description,
        private string $link,
        private float $latitude,
        private float $longitude,
        private array $categories,
        private bool $hideOnMapAccessibleThroughLink,
        public string $cartographer = ''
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
    
    public function hideOnMapAccessibleThroughLink(): bool
    {
        return $this->hideOnMapAccessibleThroughLink;
    }
}
