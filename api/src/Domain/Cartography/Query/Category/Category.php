<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Category;

use MyMaps\Domain\Cartography\Query\Map\Icon;
use MyMaps\Libraries\State;

final class Category
{
    private string $code;
    private string $icon;

    public function __construct(string $code, string $icon)
    {
        $this->code = $code;
        $this->icon = $icon;
    }

    public static function fromCode(string $code): self
    {
        try {
            $icon = (string) Icon::fromCategoryCode($code);
        } catch (\InvalidArgumentException $e) {
            $icon = '';
        }

        return new self($code, $icon);
    }

    /**
     * @param array{code: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['code']))
            ->toObject(function (array $state) {
                try {
                    $icon = (string) Icon::fromCategoryCode($state['code']);
                } catch (\InvalidArgumentException $e) {
                    $icon = '';
                }

                return new self(
                    $state['code'],
                    $icon,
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
        ];
    }

    public function hasSameState(Category $category): bool
    {
        return md5(serialize($this)) === md5(serialize($category));
    }
}
