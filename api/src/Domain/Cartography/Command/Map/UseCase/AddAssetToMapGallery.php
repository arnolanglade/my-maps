<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase;

use MyMaps\Libraries\MessageBus\Command\Command;

final class AddAssetToMapGallery implements Command
{
    public function __construct(
        private string $assetId,
        private string $mapId,
        private string $cartographer,
        private string $filename,
        private int $width,
        private int $height,
        private string $content,
        private string $tookAt,
    ) {
    }

    public function assetId(): string
    {
        return $this->assetId;
    }

    public function mapId(): string
    {
        return $this->mapId;
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }

    public function filename(): string
    {
        return $this->filename;
    }

    public function width(): int
    {
        return $this->width;
    }

    public function height(): int
    {
        return $this->height;
    }

    public function content(): string
    {
        return $this->content;
    }

    public function tookAt(): string
    {
        return $this->tookAt;
    }
}
