<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\State;

final class CartographerDataGridRow
{
    public function __construct(
        private string $username,
        private bool $isAdmin,
    ) {
    }

    /**
     * @param array{username: string, isAdmin: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['username', 'isAdmin']))
            ->toObject(function (array $state) {
                return new self(
                    $state['username'],
                    $state['isAdmin'],
                );
            });
    }

    public function normalize(): array
    {
        return [
            'id' => $this->username,
            'username' => $this->username,
            'isAdmin' => $this->isAdmin,
        ];
    }

    public function hasSameState(CartographerDataGridRow $cartographer): bool
    {
        return $this == $cartographer;
    }
}
