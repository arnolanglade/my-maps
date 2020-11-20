<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Cartographer;

use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\Username;

final class Cartographer
{
    private Username $username;
    private Email $email;

    public function __construct(Username $username, Email $email)
    {
        $this->username = $username;
        $this->email = $email;
    }

    public static function register(string $username, string $email)
    {
        return new Cartographer(new Username($username), new Email($email));
    }
}
