<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\MarkerCategory;

use MyMaps\Domain\Cartography\Command\UseCase\ValidationRule;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['ChangeCategoryIcon', 'Business'])]
#[ValidationRule\ActionCanOnlyBePerformedByAnAdministrator(groups: ['Business'])]
final class ChangeCategoryIcon implements Command
{
    public function __construct(
        private string $categoryCode,
        private string $icon,
        public string $administrator = ''
    ) {
    }

    public function administrator(): string
    {
        return $this->administrator;
    }

    public function categoryCode(): string
    {
        return $this->categoryCode;
    }

    public function icon(): string
    {
        return $this->icon;
    }
}
