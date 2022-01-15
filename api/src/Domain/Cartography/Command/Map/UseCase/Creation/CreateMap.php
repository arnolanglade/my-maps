<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation;

use MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\OnlyCartographyCanCreateMap;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['CreateMap', 'Business'])]
final class CreateMap implements Command
{
    /**
     * @param string[] $cartographersAllowedToEditMap
     */
    public function __construct(
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\MapNameShouldBeValid", 'validate'])]
        private string $name,
        private string $description,
        private array $cartographersAllowedToEditMap,
        private bool $accessibleThroughLink,
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\MapTagShouldBeValid", 'validate'])]
        private string $tag,
        #[OnlyCartographyCanCreateMap(groups: ['Business'])]
        public string $cartographer = '',
        public string $mapId = '',
    ) {
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function mane(): string
    {
        return $this->name;
    }

    public function description(): string
    {
        return $this->description;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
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
