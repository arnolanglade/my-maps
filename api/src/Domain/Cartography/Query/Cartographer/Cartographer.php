<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Cartographer implements ReadModel
{
    private string $username;

    public function __construct(string $username)
    {
        $this->username = $username;
    }

    /**
     * @param array{username: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['username']))
            ->toObject(function (array $state) {
                return new self(
                    $state['username'],
                );
            });
    }

    public function normalize(): array
    {
        return [
            'username' => $this->username,
        ];
    }

    public function hasSameState(Cartographer $cartographer): bool
    {
        return md5(serialize($this)) === md5(serialize($cartographer));
    }
}
