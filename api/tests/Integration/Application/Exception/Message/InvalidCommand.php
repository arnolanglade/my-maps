<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\Exception\Message;

use Symfony\Component\Validator\Constraints as Assert;

final class InvalidCommand
{
    /** @Assert\NotBlank */
    public string $name;
    /** @Assert\NotBlank */
    public string $price;
}
