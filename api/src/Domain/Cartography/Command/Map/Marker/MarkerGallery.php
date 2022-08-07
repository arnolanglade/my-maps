<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Asset\AssetId;

final class MarkerGallery
{
    /** @var AssetId[] */
    private array $assetIds;

    public function __construct(AssetId ...$assetIds)
    {
        $this->assetIds = $assetIds;
    }

    /**
     * @param string[] $assetIds
     */
    public static function fromStringIds(array $assetIds): self
    {
        return new self(...self::turnIntoAssetId($assetIds));
    }

    public static function empty(): self
    {
        return new self();
    }

    /**
     * @param string[] $assetIds
     */
    public function add(array $assetIds): self
    {
        return new self(...[...$this->assetIds, ...self::turnIntoAssetId($assetIds)]);
    }

    /**
     * @return string[]
     */
    public function toState(): array
    {
        return \array_map(
            fn (AssetId $assetId) => (string) $assetId,
            $this->assetIds
        );
    }

    /**
     * @param string[] $assetIds
     *
     * @return AssetId[]
     */
    private static function turnIntoAssetId(array $assetIds): array
    {
        return \array_map(
            fn (string $assetId) => new AssetId($assetId),
            $assetIds
        );
    }
}
