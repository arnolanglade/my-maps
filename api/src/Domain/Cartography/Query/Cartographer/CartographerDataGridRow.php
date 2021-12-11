<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class CartographerDataGridRow implements ReadModel
{
    public function __construct(
        private string $username,
        private bool $isAdmin,
        private bool $isPremium,
    ) {
    }

    /**
     * @param array{username: string, isAdmin: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State($state, ['username', 'isAdmin', 'isPremium']))
            ->toObject(function (array $state) {
                return new self(
                    $state['username'],
                    $state['isAdmin'],
                    $state['isPremium'],
                );
            });
    }

    /**
     * @return array{id: string, username: string, isAdmin: bool}
     */
    public function normalize(): array
    {
        return [
            'id' => $this->username,
            'username' => $this->username,
            'isAdmin' => $this->isAdmin,
            'isPremium' => $this->isPremium,
        ];
    }

    public function hasSameState(CartographerDataGridRow $cartographer): bool
    {
        return $this == $cartographer;
    }
}
