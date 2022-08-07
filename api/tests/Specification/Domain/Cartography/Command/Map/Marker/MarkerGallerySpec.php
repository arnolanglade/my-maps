<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Marker;

use MyMaps\Domain\Cartography\Command\Map\Asset\AssetId;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerGallery;
use PhpSpec\ObjectBehavior;

class MarkerGallerySpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new AssetId('ea526960-5d9f-4762-b886-9752781ce828'),
            new AssetId('be750b4a-2aa5-4a84-8a60-f47f249e0353'),
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerGallery::class);
    }

    function it builds the marker gallery from its string ids()
    {
        $this::fromStringIds(['ea526960-5d9f-4762-b886-9752781ce828'])->shouldBeLike(new MarkerGallery(
            new AssetId('ea526960-5d9f-4762-b886-9752781ce828'),
        ));
    }

    function it creates an empty marker list()
    {
        $this::empty()->shouldBeLike(new MarkerGallery());
    }

    function it adds an asset to the marker gallery()
    {
        $this->add(['7c01ed0c-e712-49c5-9ff7-56f23300d89c'])->shouldBeLike(new MarkerGallery(
            new AssetId('ea526960-5d9f-4762-b886-9752781ce828'),
            new AssetId('be750b4a-2aa5-4a84-8a60-f47f249e0353'),
            new AssetId('7c01ed0c-e712-49c5-9ff7-56f23300d89c'),
        ));
    }

    function it turns the marker gallery to its state()
    {
        $this->toState()->shouldReturn([
            'ea526960-5d9f-4762-b886-9752781ce828',
            'be750b4a-2aa5-4a84-8a60-f47f249e0353',
        ]);
    }
}
