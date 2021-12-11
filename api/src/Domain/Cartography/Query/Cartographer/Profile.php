<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Profile implements ReadModel
{
    public function __construct(
        private string $username,
        private string $email,
        private bool $isAdmin,
        private bool $isPremium,
    ) {
    }

    /**
     * @param array{username: string, email:string, isAdmin: bool} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State($state, ['username', 'email', 'isAdmin']))
            ->toObject(function (array $state) {
                return new self(
                    $state['username'],
                    $state['email'],
                    $state['isAdmin'],
                    $state['isPremium'],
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
            'isPremium' => $this->isPremium,
        ];
    }

    public function hasSameState(Profile $profile): bool
    {
        return $this == $profile;
    }
}
