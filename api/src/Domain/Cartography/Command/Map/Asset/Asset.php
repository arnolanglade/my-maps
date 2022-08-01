<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\Asset;

use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Map\MapId;
use MyMaps\Libraries\State;

final class Asset
{
    public function __construct(
        private AssetId $assetId,
        private MapId $mapId,
        private Filename $filename,
        private Content $content,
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
            new AssetId($assetId),
            new MapId($mapId),
            new Filename($filename),
            new Content($content),
            new Username($addedBy),
            ExifData::fromArray($exifData),
        );
    }

    public static function whatever(
        string $assetId = '02765496-a379-4a06-b7a5-4699ef2e2c8a',
        string $mapId = 'd78ac5e7-3491-4bd9-b1c7-4e65613442eb',
        string $filename = 'my-photo.jpg',
        string $content = 'content',
        string $addedBy = 'arn0',
        int $width = 200,
        int $height = 300,
        string $tookAt = '15-12-2022',
    ): self {
        return new self(
            new AssetId($assetId),
            new MapId($mapId),
            new Filename($filename),
            new Content($content),
            new Username($addedBy),
            new ExifData($width, $height, new \Safe\DateTimeImmutable($tookAt)),
        );
    }

    /**
     * @param array{assetId: string, mapId: string, filename: string, content: string, width: int, height: int, addedBy: string, tookAt: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State(
            $state,
            [
                'assetId',
                'mapId',
                'filename',
                'content',
                'addedBy',
                'width',
                'height',
                'tookAt',
            ]
        ))->toObject(function (array $state) {
            return new self(
                new AssetId($state['assetId']),
                new MapId($state['mapId']),
                new Filename($state['filename']),
                new Content($state['content']),
                new Username($state['addedBy']),
                new ExifData($state['width'], $state['height'], new \Safe\DateTimeImmutable($state['tookAt'])),
            );
        });
    }

    public function id(): AssetId
    {
        return $this->assetId;
    }

    public function path(): string
    {
        return "maps/{$this->mapId}/{$this->filename}";
    }

    public function content(): string
    {
        return (string) $this->content;
    }

    /**
     * @return array{assetId: string, mapId: string, filename: string, content: string, width: int, height: int, addedBy: string, tookAt: string}
     */
    public function toState(): array
    {
        return [
            'assetId' => (string) $this->assetId,
            'path' => $this->path(),
            'mapId' => (string) $this->mapId,
            'filename' => (string) $this->filename,
            'content' => (string) $this->content,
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
}
