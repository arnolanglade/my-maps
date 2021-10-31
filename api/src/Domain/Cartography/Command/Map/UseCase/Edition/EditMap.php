<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Edition;

use MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule;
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
        private string $mapId,
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", 'validate'])]
        private string $name,
        private string $description,
        private bool $accessibleThroughLink,
        private array $cartographersAllowedToEditMap,
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\MapTagShouldBeValid", 'validate'])]
        private string $tag,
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

    public function name(): string
    {
        return $this->name;
    }

    public function description(): string
    {
        return $this->description;
    }

    public function accessibleThroughLink(): bool
    {
        return $this->accessibleThroughLink;
    }

    public function tag(): string
    {
        return $this->tag;
    }

    /**
     * @return string[]
     */
    public function cartographersAllowedToEditMap(): array
    {
        return $this->cartographersAllowedToEditMap;
    }
}
