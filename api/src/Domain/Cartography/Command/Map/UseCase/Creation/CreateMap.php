<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['CreateMap', 'Business'])]
final class CreateMap implements Command
{
    /** @var string[] */
    private array $cartographersAllowedToEditMap;

    /**
     * @param string[] $cartographersAllowedToEditMap
     */
    public function __construct(
        #[Assert\Callback(["MyMaps\Domain\Cartography\Command\Map\UseCase\ValidationRule\Superficial\MapNameShouldBeValid", 'validate'])]
        private string $name,
        private string $description,
        array $cartographersAllowedToEditMap,
        #[ValidationRule\OnlyCartographyCanCreateMap(groups: ['Business'])]
        public string $cartographer = '',
        public string $mapId = '',
        public bool $readOnly
    ) {
        $this->cartographersAllowedToEditMap = $cartographersAllowedToEditMap;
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

    public function readOnly(): bool
    {
        return $this->readOnly;
    }

    /**
     * @return string[]
     */
    public function cartographersAllowedToEditMap(): array
    {
        return $this->cartographersAllowedToEditMap;
    }
}
