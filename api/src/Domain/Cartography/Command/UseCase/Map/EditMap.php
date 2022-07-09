<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['EditMap', 'Business'])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
final class EditMap implements Command
{
    /**
     * @param string[] $cartographersAllowedToEditMap
     */
    public function __construct(
        public string $mapId,
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule\MapNameShouldBeValid", 'validate'])]
        public string $name,
        public string $description,
        public bool $accessibleThroughLink,
        public array $cartographersAllowedToEditMap,
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule\MapTagShouldBeValid", 'validate'])]
        public string $tag,
        public string $cartographer = ''
    ) {
    }
}
