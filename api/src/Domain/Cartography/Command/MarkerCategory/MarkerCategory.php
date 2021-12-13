<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class MarkerCategory
{
    use EventRecorderCapabilities;

    public function __construct(
        private MarkerCategoryCode $code,
        private Icon $icon
    ) {
        $this->recordEvent(new MarkerCategoryCreated($code, $icon));
    }

    public static function fromCode(string $code): self
    {
        return new self(new MarkerCategoryCode($code), Icon::none());
    }

    /**
     * @param array{code: string, icon: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State($state, ['code', 'icon']))
            ->toObject(function (array $state) {
                $map = new self(
                    new MarkerCategoryCode($state['code']),
                    new Icon($state['icon'])
                );

                $map->eraseRecordedEvents();

                return $map;
            });
    }

    public function code(): MarkerCategoryCode
    {
        return $this->code;
    }

    public function changeIcon(string $icon): void
    {
        $this->icon = new Icon($icon);
        $this->recordEvent(new MarkerCategoryIconChanged($this->code, $this->icon));
    }

    /**
     * @return array{code: string, icon: string}
     */
    public function toState(): array
    {
        return [
            'code' => (string) $this->code,
            'icon' => (string) $this->icon,
        ];
    }

    public function hasSameState(MarkerCategory $category): bool
    {
        return
            $this->code == $category->code &&
            $this->icon == $category->icon
        ;
    }
}
