<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Profile implements ReadModel
{
    private string $username;
    private string $email;
    private bool $isAdmin;

    public function __construct(string $username, string $email, bool $isAdmin)
    {
        $this->username = $username;
        $this->email = $email;
        $this->isAdmin = $isAdmin;
    }

    /**
     * @param array{username: string, email:string, isAdmin: bool} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['username', 'email', 'isAdmin']))
            ->toObject(function (array $state) {
                return new self(
                    $state['username'],
                    $state['email'],
                    (bool) $state['isAdmin']
                );
            });
    }

    /**
     * @return array{username: string, email:string}
     */
    public function normalize(): array
    {
        return [
            'username' => $this->username,
            'email' => $this->email,
            'isAdmin' => $this->isAdmin,
        ];
    }

    public function hasSameState(Profile $profile): bool
    {
        return md5(serialize($this)) === md5(serialize($profile));
    }
}
