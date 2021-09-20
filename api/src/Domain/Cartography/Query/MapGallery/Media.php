<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class Media implements ReadModel
{
    /**
     * @param resource $content
     */
    public function __construct(
        private string $mimeType,
        private int $size,
        private $content
    ) {
    }

    /**
     * @return array{mimeType: string, size: int, content: resource}
     */
    public function normalize(): array
    {
        return [
            'mimeType' => $this->mimeType,
            'size' => $this->size,
            'content' => $this->content,
        ];
    }
}
