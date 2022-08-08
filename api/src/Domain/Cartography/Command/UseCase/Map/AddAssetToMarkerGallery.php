<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\Map;

use MyMaps\Domain\Cartography\Command\Map\Asset\Asset;
use MyMaps\Domain\OnlyPerformedByPremiumCartographer;
use MyMaps\Libraries\MessageBus\Command\Command;
use Symfony\Component\Validator\Constraints as Assert;

/**
 * @phpstan-import-type PhpExifData from Asset
 */
#[Assert\GroupSequence(['AddAssetToMarkerGallery', 'Business'])]
#[ValidationRule\OnlyMapOwnerAndAllowedCartographersCanEditMap(groups: ['Business'])]
final class AddAssetToMarkerGallery implements Command, OnlyPerformedByPremiumCartographer
{
    /**
     * @param PhpExifData $exifData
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

    public function cartographer(): string
    {
        return $this->cartographer;
    }
}
