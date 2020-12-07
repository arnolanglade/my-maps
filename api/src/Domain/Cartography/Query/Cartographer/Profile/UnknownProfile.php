<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\Profile;

final class UnknownProfile extends \Exception
{
    public static function withUsername(string $username, int $code = 0, \Exception $previous = null): self
    {
        return new self(
            "There is no profile with the username '{$username}'",
            $code,
            $previous
        );
    }
}
