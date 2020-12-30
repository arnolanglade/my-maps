<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Category
{
    use EventRecorderCapabilities;

    private CategoryCode $code;
    private Color $color;

    public function __construct(CategoryCode $code, Color $color)
    {
        $this->code = $code;
        $this->color = $color;

        $this->recordEvent(new CategoryCreated($code, $color));
    }

    public static function fromCode(string $code): self
    {
        return new self(new CategoryCode($code), new Color('#f34b21'));
    }

    /**
     * @param array{code: string, color: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['code', 'color']))
            ->toObject(function (array $state) {
                $map = new self(
                    new CategoryCode($state['code']),
                    new Color($state['color']),
                );

                $map->eraseRecordedEvents();

                return $map;
            });
    }

    public function code(): CategoryCode
    {
        return $this->code;
    }

    /**
     * @return array{code: string, color: string}
     */
    public function toState(): array
    {
        return [
            'code' => (string) $this->code,
            'color' => (string) $this->color,
        ];
    }

    public function hasSameState(Category $category): bool
    {
        return md5(serialize([
                'code' => (string) $this->code,
                'color' => (string) $this->color,
            ])) === md5(serialize([
                'code' => (string) $category->code,
                'color' => (string) $category->color,
            ]));
    }
}
