<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CartographerRegistered implements Event
{
    public function __construct(
        private Username $username,
        private Email $email,
        private IsAdmin $role
    ) {
    }

    public function username(): Username
    {
        return $this->username;
    }

    public function email(): Email
    {
        return $this->email;
    }

    public function role(): IsAdmin
    {
        return $this->role;
    }
}
