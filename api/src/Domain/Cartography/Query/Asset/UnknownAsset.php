<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Asset;

final class UnknownAsset extends \Exception
{
    public static function withAssetId(string $assetId, int $code = 0, \Exception $previous = null): self
    {
        return new self(
            "There is no asset with the id '{$assetId}'",
            $code,
            $previous
        );
    }
}
