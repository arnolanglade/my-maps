<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Username;
use MyMaps\Libraries\MessageBus\Command\Event;

final class CartographerRegistered implements Event
{
    private Username $username;
    private Email $email;

    public function __construct(Username $username, Email $email)
    {
        $this->username = $username;
        $this->email = $email;
    }

    public function username(): Username
    {
        return $this->username;
    }

    public function email(): Email
    {
        return $this->email;
    }
}
