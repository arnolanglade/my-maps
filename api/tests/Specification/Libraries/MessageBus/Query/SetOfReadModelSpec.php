<?php

namespace Specification\MyMaps\Libraries\MessageBus\Query;

use MyMaps\Libraries\MessageBus\Query\ReadModel;
use MyMaps\Libraries\MessageBus\Query\SetOfReadModel;
use PhpSpec\ObjectBehavior;

class SetOfReadModelSpec extends ObjectBehavior
{
    function let()
    {
        $generator = function() {
            yield new Model('arn0');
            yield new Model('laure');
        };
        $this->beConstructedWith($generator());
    }

    function it is initializable()
    {
        $this->shouldHaveType(SetOfReadModel::class);
    }

    function it is a read model()
    {
        $this->shouldImplement(ReadModel::class);
    }

    function it builds an empty set of read model()
    {
        $setOfReadtModel = $this::empty();
        $setOfReadtModel->normalize()->shouldReturn([]);
    }

    function it normalizes an iterable result()
    {
        $this->normalize()->shouldReturn([
            ['name' => 'arn0'],
            ['name' => 'laure'],
        ]);
    }
}
class Model
{
    public function __construct(private string $name)
    {
    }

    public function normalize(): array
    {
        return ['name' => $this->name];
    }
}