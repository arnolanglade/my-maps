<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use Safe\Exceptions\PasswordException;

final class Password implements \Stringable
{
    private string $hash;

    public function __construct(string $hash)
    {
        if (1 !== \Safe\preg_match('#^\$2y\$.{56}$#', $hash)) {
            throw new \InvalidArgumentException("The given hash {$hash} is not valid");
        }

        $this->hash = $hash;
    }

    public static function fromString(string $password): self
    {
        if (1 !== \Safe\preg_match('#(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}#', $password)) {
            throw new \InvalidArgumentException('The password must contain at least 8 characters an uppercase letter, lowercase letter and a number');
        }

        try {
            $hash = \Safe\password_hash($password, PASSWORD_BCRYPT);
        } catch (PasswordException) {
            throw new \InvalidArgumentException('Impossible to hash password');
        }

        return new self($hash);
    }

    public function __toString(): string
    {
        return $this->hash;
    }
}
