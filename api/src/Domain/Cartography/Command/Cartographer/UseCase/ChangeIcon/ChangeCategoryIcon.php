<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer\UseCase\ChangeIcon;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"ChangeCategoryIcon", "Business"})
 */
final class ChangeCategoryIcon implements Command
{
    private string $administrator;
    private string $category;
    private string $icon;

    public function __construct(string $administrator, string $category, string $icon)
    {
        $this->administrator = $administrator;
        $this->category = $category;
        $this->icon = $icon;
    }

    public function administrator(): string
    {
        return $this->administrator;
    }

    public function category(): string
    {
        return $this->category;
    }

    public function icon(): string
    {
        return $this->icon;
    }
}
