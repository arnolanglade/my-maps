<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['AddMarkerToMap', 'Business'])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
#[ValidationRule\MarkerShouldNotBeAddedTwiceToMap(groups: ['Business'])]
#[Assert\Callback(["MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule\MarkerLocationShouldBeValid", 'validate'])]
final class AddMarkerToMap implements Command
{
    /**
     * @param string[] $categories
     */
    public function __construct(
        #[ValidationRule\MapShouldExist]
        public string $mapId,
        public string $markerId,
        public float $latitude,
        public float $longitude,
        public string $name,
        public string $address,
        public string $description,
        public string $link,
        public array $categories,
        public string $mapboxId,
        public string $cartographer,
        public bool $hideOnMapAccessibleThroughLink,
    ) {
    }
}
