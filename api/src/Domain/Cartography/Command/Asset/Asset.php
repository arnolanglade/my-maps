<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset;

use Symfony\Component\String\Slugger\AsciiSlugger;

final class Asset
{
    public function __construct(
        private string $assetId,
        private string $mapId,
        private string $filename,
        private int $width,
        private int $height,
        private string $content,
        private string $addedBy,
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
     * @return array{path: string, mapId: string, filename: string, width: int, height: int, addedBy: string}
     */
    public function toState(): array
    {
        return [
            'assetId' => $this->assetId,
            'path' => $this->path(),
            'mapId' => $this->mapId,
            'filename' => $this->filename(),
            'width' => $this->width,
            'height' => $this->height,
            'addedBy' => $this->addedBy,
        ];
    }

    public function hasSameState(Asset $asset): bool
    {
        return $this == $asset;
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
