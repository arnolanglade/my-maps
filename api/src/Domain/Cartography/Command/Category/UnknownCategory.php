<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category;

final class UnknownCategory extends \Exception
{
    public static function withCode(CategoryCode $categoryCode, int $code = 0, \Exception $previous = null): self
    {
        return new self(
            "There is no category with the code '{$categoryCode}'",
            $code,
            $previous
        );
    }
}
