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
            yield Asset::whatever(assetId: 'd587270f-8f7e-4d6e-85be-7b86e2a4342d');
            yield Asset::whatever(assetId: '0232be89-9e87-4fd6-8c84-f66cab11f902');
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
        $this->normalize()->shouldReturn([
            'name' => 'map name',
            'assets' => [
                Asset::whatever(assetId: 'd587270f-8f7e-4d6e-85be-7b86e2a4342d')->normalize(),
                Asset::whatever(assetId: '0232be89-9e87-4fd6-8c84-f66cab11f902')->normalize(),
            ],
        ]);
    }
}
