<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\MarkerCategory;

use MyMaps\Domain\OnlyPerformedAdministrator;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['ChangeCategoryIcon', 'Business'])]
final class ChangeCategoryIcon implements Command, OnlyPerformedAdministrator
{
    public function __construct(
        public string $categoryCode,
        public string $icon,
        public string $administrator = ''
    ) {
    }

    public function administrator(): string
    {
        return $this->administrator;
    }
}
