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
     * @return array{Content-Transfer-Encoding: string, Content-Type: string, Content-Length: int}
     */
    public function normalize(): array
    {
        return [
            'Content-Transfer-Encoding' => 'binary',
            'Content-Type' => $this->mimeType,
            'Content-Length' => $this->size,
        ];
    }

    /**
     * @return resource
     */
    public function content()
    {
        return $this->content;
    }
}
