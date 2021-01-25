<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Category;

use MyMaps\Libraries\State;

final class Category
{
    private string $code;

    public function __construct(string $code)
    {
        $this->code = $code;
    }

    /**
     * @param array{code: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['code']))
            ->toObject(function (array $state) {
                return new self(
                    $state['code'],
                );
            });
    }

    /**
     * @return array{code: string}
     */
    public function normalize(): array
    {
        return [
            'code' => $this->code,
        ];
    }

    public function hasSameState(Category $category): bool
    {
        return md5(serialize($this)) === md5(serialize($category));
    }
}
