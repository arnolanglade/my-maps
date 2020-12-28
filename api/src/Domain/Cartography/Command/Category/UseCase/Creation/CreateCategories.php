<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category\UseCase\Creation;

use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"CreateCategories", "Business"})
 */
final class CreateCategories implements Command
{
    /** @var string[] */
    private array $categoryCodes;

    /**
     * @param string[] $categoryCodes
     */
    public function __construct(array $categoryCodes)
    {
        $this->categoryCodes = $categoryCodes;
    }

    /**
     * @return string[]
     */
    public function categoryCodes(): array
    {
        return $this->categoryCodes;
    }
}
