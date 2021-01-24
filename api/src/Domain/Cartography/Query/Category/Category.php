<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Category;

final class Category
{
    private string $code;

    public function __construct(string $code)
    {
        $this->code = $code;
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
}
