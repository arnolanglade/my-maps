<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MarkerCategory;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\State;

final class MarkerCategory implements ReadModel
{
    public function __construct(
        private string $code,
        private string $icon,
        private string $iconColor,
        private string $labelEn,
        private string $labelFr,
    ) {
    }

    /**
     * @param array{code: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State($state, ['code', 'icon', 'labelEn', 'labelFr']))
            ->toObject(function (array $state) {
                return new self(
                    $state['code'],
                    $state['icon'],
                    (new Icon($state['icon']))->color(),
                    $state['labelEn'],
                    $state['labelFr'],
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
            'labelEn' => $this->labelEn,
            'labelFr' => $this->labelFr,
        ];
    }

    public function hasSameState(MarkerCategory $category): bool
    {
        return $this == $category;
    }
}
