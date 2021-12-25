<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\Medium;
use MyMaps\Domain\Cartography\Query\MapGallery\MapGallery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use PhpSpec\ObjectBehavior;

class MapGallerySpec extends ObjectBehavior
{
    function let () {
        $galleryItemGenerator = function() {
            yield new Medium(
                'http://localhost/map/thumbnail/photo.jpg',
                'http://localhost/map/preview/photo.jpg',
                200,
                300
            );
            yield new Medium(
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
         $normalizedGallery->shouldHaveKey('media');
         $normalizedGallery['media']->shouldHaveCount(2);
    }
}
