<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Cartographer\UseCase;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"RegisterCartographer", "Business"})
 */
final class RegisterCartographer
{
    private string $username;
    private string $email;

    public function __construct(
        string $username = '',
        string $email = ''
    ) {
        $this->email = $email;
        $this->username = $username;
    }

    public function username(): string
    {
        return $this->username;
    }

    public function email(): string
    {
        return $this->email;
    }
}
