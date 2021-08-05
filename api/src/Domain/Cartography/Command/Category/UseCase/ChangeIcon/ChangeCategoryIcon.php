<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category\UseCase\ChangeIcon;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"ChangeCategoryIcon", "Business"})
 * @MyMaps\Domain\Cartography\Command\Category\UseCase\ValidationRule\OnlyAdministratorCanEditCategories(groups={"Business"})
 */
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
