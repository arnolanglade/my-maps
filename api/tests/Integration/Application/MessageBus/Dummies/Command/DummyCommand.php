<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\MessageBus\Dummies\Command;

use Symfony\Component\Validator\Constraints as Assert;

final class DummyCommand
{
    /** @Assert\NotBlank */
    public string $parameter;

    public function __construct(string $parameter = '')
    {
        $this->parameter = $parameter;
    }
}
