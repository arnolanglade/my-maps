<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MarkerCategory;

use MyMaps\Domain\Cartography\Query\MarkerCategory\Icon;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class MarkerCategory implements ReadModel
{
    public function __construct(
        private string $code,
        private string $icon,
        private string $iconColor,
    ) {
    }

    /**
     * @param array{code: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['code', 'icon']))
            ->toObject(function (array $state) {
                return new self(
                    $state['code'],
                    $state['icon'],
                    (new Icon($state['icon']))->color(),
                );
            });
    }

    /**
     * @return array{code: string, icon: string}
     */
    public function normalize(): array
    {
        return [
            'code' => $this->code,
            'icon' => $this->icon,
            'iconColor' => $this->iconColor,
        ];
    }

    public function hasSameState(MarkerCategory $category): bool
    {
        return $this == $category;
    }
}
