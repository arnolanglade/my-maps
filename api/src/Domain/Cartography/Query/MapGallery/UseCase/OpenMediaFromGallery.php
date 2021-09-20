<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery\UseCase;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenMediaFromGallery implements Query
{
    public function __construct(
        private string $mapId,
        private string $filename,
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
}
