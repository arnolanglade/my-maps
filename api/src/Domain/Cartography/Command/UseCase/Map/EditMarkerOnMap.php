<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule as MarkerValidationRule;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['EditMarkerOnMap', 'Business'])]
#[Assert\Callback(["MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule\MarkerLocationShouldBeValid", 'validate'])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
#[MarkerValidationRule\MarkerShouldBeAddedToMap(groups: ['Business'])]
final class EditMarkerOnMap implements Command
{
    /**
     * @param string[] $categories
     */
    public function __construct(
        #[ValidationRule\MapShouldExist]
        public string $mapId,
        public string $markerId,
        public string $name,
        public string $address,
        public string $description,
        public string $link,
        public float $latitude,
        public float $longitude,
        public array $categories,
        public bool $hideOnMapAccessibleThroughLink,
        public string $cartographer = ''
    ) {
    }
}
