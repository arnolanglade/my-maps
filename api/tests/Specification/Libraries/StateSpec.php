<?php

namespace Specification\MyMaps\Libraries;

use MyMaps\Libraries\State;
use PhpSpec\ObjectBehavior;

class StateSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            [
                'mapId' => '954070a3-7920-46ec-9519-8d64a12a4a1b',
                'name' => 'Map name',
                'otherField' => 'value',
            ],
            ['mapId', 'name']
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(State::class);
    }

    function it turns state into an object()
    {
        $this->toObject(fn(array $state) => new MyObject($state['mapId'], $state['name']))
            ->shouldBeLike(new MyObject('954070a3-7920-46ec-9519-8d64a12a4a1b', 'Map name'));
    }

    function it raise an error if the given state have missing excepted keys()
    {
        $this->beConstructedWith(
            [],
            ['mapId', 'name']
        );

        $this->shouldThrow(\InvalidArgumentException::class)->during('toObject', [
            fn(array $state) => new MyObject($state['mapId'], $state['name'])
        ]);
    }
}

class MyObject
{
    private string $id;
    private string $name;

    public function __construct(string $id, string $name)
    {
        $this->id = $id;
        $this->name = $name;
    }
}

