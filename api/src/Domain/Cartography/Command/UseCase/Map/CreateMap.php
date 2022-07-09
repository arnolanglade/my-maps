<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule\OnlyCartographyCanCreateMap;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['CreateMap', 'Business'])]
final class CreateMap implements Command
{
    /**
     * @param string[] $cartographersAllowedToEditMap
     */
    public function __construct(
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule\MapNameShouldBeValid", 'validate'])]
        public string $name,
        public string $description,
        public array $cartographersAllowedToEditMap,
        public bool $accessibleThroughLink,
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\UseCase\Map\ValidationRule\MapTagShouldBeValid", 'validate'])]
        public string $tag,
        #[OnlyCartographyCanCreateMap(groups: ['Business'])]
        public string $cartographer = '',
        public string $mapId = '',
    ) {
    }
}
