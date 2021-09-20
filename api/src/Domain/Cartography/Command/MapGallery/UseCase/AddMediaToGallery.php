<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MapGallery\UseCase;

use MyMaps\Libraries\MessageBus\Command\Command;

final class AddMediaToGallery implements Command
{
    public function __construct(
        private string $cartographer,
        private string $mapId,
        private string $filename,
        private int $width,
        private int $height,
        private string $content,
    ) {
    }

    public function cartographer(): string
    {
        return $this->cartographer;
    }
    
    public function mapId(): string
    {
        return $this->mapId;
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
}
