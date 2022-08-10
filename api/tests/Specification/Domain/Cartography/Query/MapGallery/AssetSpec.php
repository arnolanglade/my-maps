<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\Asset;
use PhpSpec\ObjectBehavior;

class AssetSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            'd587270f-8f7e-4d6e-85be-7b86e2a4342d',
            'http://localhost/map/thumbnail/photo.jpg',
            'http://localhost/map/preview/photo.jpg',
            200,
            300
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(Asset::class);
    }

    function it builds an asset from whatever()
    {
        $this::whatever()->shouldBeLike(new Asset(
            'd587270f-8f7e-4d6e-85be-7b86e2a4342d',
            'http://localhost/map/thumbnail/photo.jpg',
            'http://localhost/map/preview/photo.jpg',
            200,
            300
        ));
    }

    function it normalizes thumbnail()
    {
        $this->normalize()->shouldReturn([
            'assetId' => 'd587270f-8f7e-4d6e-85be-7b86e2a4342d',
            'thumbnail' => 'http://localhost/map/thumbnail/photo.jpg',
            'preview' => 'http://localhost/map/preview/photo.jpg',
            'width' => 200,
            'height' => 300,
        ]);
    }
}
