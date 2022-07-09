<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\MarkerCategory;

use MyMaps\Domain\AdministratorAwareMessage;
use MyMaps\Domain\Cartography\Command\UseCase\ValidationRule;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

#[Assert\GroupSequence(['ChangeCategoryIcon', 'Business'])]
#[ValidationRule\ActionCanOnlyBePerformedByAnAdministrator(groups: ['Business'])]
final class ChangeCategoryIcon implements Command, AdministratorAwareMessage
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
