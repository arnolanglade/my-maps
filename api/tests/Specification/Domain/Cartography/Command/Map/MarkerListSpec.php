<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map;

use MyMaps\Domain\Cartography\Command\Map\Marker\Marker;
use MyMaps\Domain\Cartography\Command\Map\Marker\MarkerId;
use MyMaps\Domain\Cartography\Command\Map\MarkerList;
use PhpSpec\ObjectBehavior;

class MarkerListSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(Marker::whatever(markerId: 'id1'), Marker::whatever(markerId: 'id2'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerList::class);
    }

    function it builds a list from state()
    {
        $marker = Marker::whatever();
        $this::fromState(\Safe\json_encode([$marker->toState()]))->shouldBeLike(new MarkerList($marker));
    }

    function it creates an empty marker list()
    {
        $this::empty()->shouldBeLike(new MarkerList());
    }

    function it adds a marker to the list()
    {
        $marker = Marker::whatever(markerId: 'id3');
        $this->add($marker)->shouldBeLike(new MarkerList(
            $marker,
            Marker::whatever(markerId: 'id1'),
            Marker::whatever(markerId: 'id2'),
        ));
    }

    function it gets a marker by its id()
    {
        $this->getById(new MarkerId('id2'))->shouldBeLike(Marker::whatever(markerId: 'id2'));
    }

    function it raises an error when the marker does not exist()
    {
        $this->shouldThrow(\InvalidArgumentException::class)
            ->during('getById', [new MarkerId('id3')]);
    }

    function it returns true if a marker exists()
    {
        $this->has(new MarkerId('id2'))->shouldReturn(true);
    }

    function it returns false if a marker does not exists()
    {
        $this->has(new MarkerId('id2'))->shouldReturn(true);
    }

    function it remove a marker from the list by id()
    {
        $this->remove(new MarkerId('id2'))->shouldBeLike(new MarkerList(Marker::whatever(markerId: 'id1')));
    }

    function it gets all marker category codes()
    {
        $this->beConstructedWith(
            Marker::whatever(categories: ['bar', 'pub']),
            Marker::whatever(categories: ['restaurant', 'pub'])
        );

        $this->getMarkerCategoryCodes()->shouldReturn(['restaurant', 'pub', 'bar']);
    }

    function it turns the marker list a its state representation()
    {
        $this->toState()->shouldHaveCount(2);
    }
}
