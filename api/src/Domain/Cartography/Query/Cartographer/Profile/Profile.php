<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer\Profile;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Profile implements ReadModel
{
    private string $username;
    private string $email;

    public function __construct(string $username, string $email)
    {
        $this->username = $username;
        $this->email = $email;
    }

    /**
     * @param array{username: string, email:string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['username', 'email']))
            ->toObject(function (array $state) {
                return new self(
                    $state['username'],
                    $state['email'],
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
        ];
    }

    public function hasSameState(Profile $profile): bool
    {
        return md5(serialize($this)) === md5(serialize($profile));
    }
}
