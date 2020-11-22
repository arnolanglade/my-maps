<?php

namespace Specification\MyMaps\Libraries;

use MyMaps\Libraries\Result;
use PhpSpec\ObjectBehavior;

class ResultSpec extends ObjectBehavior
{
    function it normalizes an iterable result()
    {
        $this->beConstructedWith([new Model('arn0'), new Model('laure')]);

        $this->normalize()->shouldReturn([
            ['name' => 'arn0'],
            ['name' => 'laure'],
        ]);
    }

    function it normalizes an empty iterable result()
    {
        $this->beConstructedWith([]);

        $this->normalize()->shouldReturn([]);
    }

    function it normalizes a result()
    {
        $this->beConstructedWith(new Model('arn0'));

        $this->normalize()->shouldReturn(['name' => 'arn0']);
    }
}

class Model
{
    private string $name;

    public function __construct(string $name)
    {
        $this->name = $name;
    }

    public function normalize(): array
    {
        return ['name' => $this->name];
    }
}