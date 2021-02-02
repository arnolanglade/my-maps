<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Category
{
    use EventRecorderCapabilities;

    private CategoryCode $code;
    private Icon $icon;

    public function __construct(CategoryCode $code, Icon $icon)
    {
        $this->code = $code;
        $this->icon = $icon;

        $this->recordEvent(new CategoryCreated($code, $icon));
    }

    public static function fromCode(string $code): self
    {
        return new self(new CategoryCode($code), Icon::none());
    }

    /**
     * @param array{code: string, icon: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['code', 'icon']))
            ->toObject(function (array $state) {
                $map = new self(
                    new CategoryCode($state['code']),
                    new Icon($state['icon'])
                );

                $map->eraseRecordedEvents();

                return $map;
            });
    }

    public function code(): CategoryCode
    {
        return $this->code;
    }

    public function changeIcon(string $icon): void
    {
        $this->icon = new Icon($icon);
        $this->recordEvent(new CategoryIconChanged($this->code, $this->icon));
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

    public function hasSameState(Category $category): bool
    {
        return md5(serialize([
                'code' => (string) $this->code,
                'icon' => (string) $this->icon,
            ])) === md5(serialize([
                'code' => (string) $category->code,
                'icon' => (string) $category->icon,
            ]));
    }
}
