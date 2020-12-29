<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Category
{
    use EventRecorderCapabilities;

    private string $code;
    private string $color;

    public function __construct(string $code, string $color)
    {
        $this->code = $code;
        $this->color = $color;

        $this->recordEvent(new CategoryCreated($code, $color));
    }

    public static function create(string $code): self
    {
        return new self($code, '#f34b21');
    }

    public static function fromState(array $state): self
    {
        return (new State($state, ['code', 'color']))
            ->toObject(function (array $state) {
                $map = new self(
                    $state['code'],
                    $state['color'],
                );

                $map->eraseRecordedEvents();

                return $map;
            });
    }


    /**
     * @return array{code: string, color: string}
     */
    public function toState(): array
    {
        return [
            'code' => $this->code,
            'color' => $this->color,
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
