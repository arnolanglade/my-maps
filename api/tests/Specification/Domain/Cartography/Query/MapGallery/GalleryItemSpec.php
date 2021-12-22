<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\GalleryItem;
use PhpSpec\ObjectBehavior;

class GalleryItemSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            'http://localhost/map/thumbnail/photo.jpg',
            'http://localhost/map/preview/photo.jpg',
            200,
            300
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(GalleryItem::class);
    }

    function it normalizes thumbnail()
    {
        $this->normalize()->shouldReturn([
            'thumbnail' => 'http://localhost/map/thumbnail/photo.jpg',
            'preview' => 'http://localhost/map/preview/photo.jpg',
            'width' => 200,
            'height' => 300,
        ]);
    }
}
