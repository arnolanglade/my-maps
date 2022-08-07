<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;
use MyMaps\Libraries\MessageBus\Command\Command;

/**
 * @phpstan-import-type PhpExifData from Asset
 */
final class AddAssetToMapGallery implements Command
{
    /**
     * @param PhpExifData $exifData
     */
    public function __construct(
        public string $assetId,
        public string $mapId,
        public string $cartographer,
        public string $filename,
        public string $content,
        public array $exifData,
    ) {
    }
}
