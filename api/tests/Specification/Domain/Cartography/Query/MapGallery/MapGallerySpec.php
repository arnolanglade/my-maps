<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\Asset;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGallery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use PhpSpec\ObjectBehavior;

class MapGallerySpec extends ObjectBehavior
{
    function let () {
        $galleryItemGenerator = function() {
            yield new Asset(
                'd587270f-8f7e-4d6e-85be-7b86e2a4342d',
                'http://localhost/map/thumbnail/photo.jpg',
                'http://localhost/map/preview/photo.jpg',
                200,
                300
            );
            yield new Asset(
                '0232be89-9e87-4fd6-8c84-f66cab11f902',
                'http://localhost/map/thumbnail/photo.jpg',
                'http://localhost/map/preview/photo.jpg',
                200,
                300
            );
        };
        $this->beConstructedWith('map name', new SetOfReadModel($galleryItemGenerator()));
    }

    function it is a read model()
    {
        $this->shouldImplement(ReadModel::class);
    }

    function it is initializable()
    {
        $this->shouldHaveType(MapGallery::class);
    }

    function it normalizes the name of the map()
    {
         $this->normalize()->shouldHaveKeyWithValue('name', 'map name');
    }

    function it normalizes the gallery item()
    {
         $normalizedGallery = $this->normalize();
         $normalizedGallery->shouldHaveKey('assets');
         $normalizedGallery['assets']->shouldHaveCount(2);
    }
}
