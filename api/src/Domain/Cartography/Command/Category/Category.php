<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Category
{
    use EventRecorderCapabilities;

    private CategoryCode $code;

    public function __construct(CategoryCode $code)
    {
        $this->code = $code;

        $this->recordEvent(new CategoryCreated($code));
    }

    public static function fromCode(string $code): self
    {
        return new self(new CategoryCode($code));
    }

    /**
     * @param array{code: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['code']))
            ->toObject(function (array $state) {
                $map = new self(
                    new CategoryCode($state['code'])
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
     * @return array{code: string}
     */
    public function toState(): array
    {
        return [
            'code' => (string) $this->code,
        ];
    }

    public function hasSameState(Category $category): bool
    {
        return md5(serialize([
                'code' => (string) $this->code,
            ])) === md5(serialize([
                'code' => (string) $category->code,
            ]));
    }
}
