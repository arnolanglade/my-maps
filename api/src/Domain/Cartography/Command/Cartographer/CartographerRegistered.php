<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Libraries\MessageBus\Command\Event;

final class CartographerRegistered implements Event
{
    private Username $username;
    private Email $email;
    private Role $role;

    public function __construct(Username $username, Email $email, Role $role)
    {
        $this->username = $username;
        $this->email = $email;
        $this->role = $role;
    }

    public function username(): Username
    {
        return $this->username;
    }

    public function email(): Email
    {
        return $this->email;
    }

    public function role(): Role
    {
        return $this->role;
    }
}
