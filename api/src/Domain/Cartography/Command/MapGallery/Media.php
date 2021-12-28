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
        return "maps/{$this->mapId}/{$this->filename()}";
    }

    public function content(): string
    {
        return $this->content;
    }

    /**
     * @return array{path: string, mapId: string, filename: string, width: int, height: int}
     */
    public function toState(): array
    {
        return [
            'path' => $this->path(),
            'mapId' => $this->mapId,
            'filename' => $this->filename(),
            'width' => $this->width,
            'height' => $this->height,
        ];
    }

    public function hasSameState(Media $media): bool
    {
        return $this == $media;
    }

    private function filename(): string
    {
        $fileInfo = new \SplFileInfo($this->filename);
        $extension = $fileInfo->getExtension();
        $basename = $fileInfo->getBasename($fileInfo->getExtension());
        $filename = (new AsciiSlugger())->slug($basename)->toString();

        return "{$filename}.{$extension}";
    }
}
