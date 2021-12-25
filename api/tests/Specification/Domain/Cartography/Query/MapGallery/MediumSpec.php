<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\Medium;
use PhpSpec\ObjectBehavior;

class MediumSpec extends ObjectBehavior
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
        $this->shouldHaveType(Medium::class);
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
