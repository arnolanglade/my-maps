<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\MapGallery\UseCase;

use MyMaps\Libraries\MessageBus\Query\Query;

final class OpenMediaFromGallery implements Query
{
    public function __construct(
        private string $cartographer,
        private string $mapId,
        private string $filename,
        private string $filter,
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

    public function filter(): string
    {
        return $this->filter;
    }
}
