<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\GalleryItem;
use MyMaps\Domain\Cartography\Query\MapGallery\Gallery;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use PhpSpec\ObjectBehavior;

class GallerySpec extends ObjectBehavior
{
    function let () {
        $galleryItemGenerator = function() {
            yield new GalleryItem(
                'http://localhost/map/thumbnail/photo.jpg',
                'http://localhost/map/preview/photo.jpg',
                200,
                300
            );
            yield new GalleryItem(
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
        $this->shouldHaveType(Gallery::class);
    }

    function it normalizes the name of the map()
    {
         $this->normalize()->shouldHaveKeyWithValue('name', 'map name');
    }

    function it normalizes the gallery item()
    {
         $normalizedGallery = $this->normalize();
         $normalizedGallery->shouldHaveKey('items');
         $normalizedGallery['items']->shouldHaveCount(2);
    }
}
