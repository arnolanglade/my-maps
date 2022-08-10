<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\Asset;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGalleryWithMarkerGallery;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use PhpSpec\ObjectBehavior;

class MapGalleryWithMarkerGallerySpec extends ObjectBehavior
{
    function let () {
        $galleryItemGenerator = function() {
            yield Asset::whatever(assetId: 'd587270f-8f7e-4d6e-85be-7b86e2a4342d');
            yield Asset::whatever(assetId: '0232be89-9e87-4fd6-8c84-f66cab11f902');
        };
        $this->beConstructedWith(
            ['e278ef4e-38f4-43c7-bdf3-bca9e48d9801'],
            new SetOfReadModel($galleryItemGenerator())
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapGalleryWithMarkerGallery::class);
    }

    function it normalizes the map gallery with marker gallery()
    {
        $this->normalize()->shouldReturn([
            'markerGallery' => ['e278ef4e-38f4-43c7-bdf3-bca9e48d9801'],
            'mapGallery' => [
                Asset::whatever(assetId: 'd587270f-8f7e-4d6e-85be-7b86e2a4342d')->normalize(),
                Asset::whatever(assetId: '0232be89-9e87-4fd6-8c84-f66cab11f902')->normalize(),
            ],
        ]);
    }
}
