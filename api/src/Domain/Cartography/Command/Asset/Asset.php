<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Asset;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use Symfony\Component\String\Slugger\AsciiSlugger;

final class Asset
{
    public function __construct(
        private string $assetId,
        private MapId $mapId,
        private string $filename,
        private string $content,
        private Username $addedBy,
        private ExifData $exifData,
    ) {
    }

    /**
     * @param array{COMPUTED: array{Height: int, Width: int}, DateTimeOriginal: string, Orientation: int} $exifData
     */
    public static function create(
        string $assetId,
        string $mapId,
        string $filename,
        string $content,
        string $addedBy,
        array $exifData,
    ): self {
        return new self(
            $assetId,
            new MapId($mapId),
            $filename,
            $content,
            new Username($addedBy),
            new ExifData($exifData),
        );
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
            'mapId' => (string) $this->mapId,
            'filename' => $this->filename(),
            'width' => $this->exifData->width(),
            'height' => $this->exifData->height(),
            'addedBy' => (string) $this->addedBy,
            'tookAt' => $this->exifData->tookAt()->format('Y-m-d H:i:s'),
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
