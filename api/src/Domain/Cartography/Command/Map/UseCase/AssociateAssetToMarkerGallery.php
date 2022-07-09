<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase;

use MyMaps\Libraries\MessageBus\Command\Command;

final class AssociateAssetToMarkerGallery implements Command
{
    public function __construct(
        private string $mapId,
        private string $markerId,
        /** @var string[] */
        private array $assets,
        private string $cartographer,
    ) {
    }

    /**
     * @return string[]
     */
    public function assets(): array
    {
        return $this->assets;
    }

    public function markerId(): string
    {
        return $this->markerId;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }
}
