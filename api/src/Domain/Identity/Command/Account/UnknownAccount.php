<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

final class UnknownAccount extends \Exception
{
    public static function withUsername(Username $username, int $code = 0, \Exception $previous = null): self
    {
        return new self(
            "There is no account with the username '{$username}'",
            $code,
            $previous
        );
    }

    public static function withEmail(Email $email, int $code = 0, \Exception $previous = null): self
    {
        return new self(
            "There is no account with the email '{$email}'",
            $code,
            $previous
        );
    }
}
