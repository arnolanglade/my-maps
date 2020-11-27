<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Identity\Command\Account\Username;

final class UnknownCartographer extends \Exception
{
    public static function withUsername(Username $username, int $code = 0, \Exception $previous = null): self
    {
        return new self(
            "There is no cartographer with the username '{$username}'",
            $code,
            $previous
        );
    }
}
