<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class Cartographer implements ReadModel
{
    public function __construct(private string $username)
    {
    }

    /**
     * @param array{username: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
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
        return $this == $cartographer;
    }
}
