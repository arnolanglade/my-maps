<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Libraries\MessageBus\Command\Command;

final class AddAssetToMarkerGallery implements Command
{
    /**
     * @param array{COMPUTED: array{Height: int, Width: int}, DateTimeOriginal: string, Orientation: int} $exifData
     */
    public function __construct(
        public string $assetId,
        public string $markerId,
        public string $mapId,
        public string $cartographer,
        public string $filename,
        public string $content,
        public array $exifData,
    ) {
    }
}
