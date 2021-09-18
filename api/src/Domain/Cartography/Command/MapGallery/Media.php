<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\MapGallery;

use Symfony\Component\String\Slugger\AsciiSlugger;

final class Media
{
    public function __construct(
        private string $mapId,
        private string $filename,
        private int $width,
        private int $height,
        private string $content,
    ) {
    }

    public function path(): string
    {
        $fileInfo = new \SplFileInfo($this->filename);
        $extension = $fileInfo->getExtension();
        $basename = $fileInfo->getBasename($fileInfo->getExtension());
        $fileName = (new AsciiSlugger())->slug("{$this->width}x{$this->height}-{$basename}");
    
        return "maps/{$this->mapId}/{$fileName}.{$extension}";
    }

    public function content(): string
    {
        return $this->content;
    }

    public function hasSameState(Media $media): bool
    {
        return $this == $media;
    }
}
