<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Query\Media\UseCase;

use MyMaps\Domain\Cartography\Query\Media\MediaGallery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;

final class OpenMediaFromGalleryHandler
{
    public function __construct(
        private MediaGallery $mediaGallery
    ) {
    }

    public function __invoke(OpenMediaFromGallery $query): ReadModel
    {
        return $this->mediaGallery->open($query->mapId(), $query->filter(), $query->filename());
    }
}
