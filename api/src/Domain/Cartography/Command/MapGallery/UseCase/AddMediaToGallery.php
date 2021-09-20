<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MapGallery\UseCase;

use MyMaps\Libraries\MessageBus\Command\Command;

final class AddMediaToGallery implements Command
{
    public function __construct(
        private string $mapId,
        private string $filename,
        private int $width,
        private int $height,
        private string $content, 
    ) {
    }

    public function mapId()
    {
        return $this->mapId;
    }

    public function filename()
    {
        return $this->filename;
    }
    
    public function width()
    {
        return $this->width;
    }
    
    public function height()
    {
        return $this->height;
    }
    
    public function content()
    {
        return $this->content;
    }
}
