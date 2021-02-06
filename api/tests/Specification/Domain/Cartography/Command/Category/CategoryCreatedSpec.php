<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Category\CategoryCreated;
use MyMaps\Domain\Cartography\Command\Category\Color;
use MyMaps\Domain\Cartography\Command\Category\Icon;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class CategoryCreatedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new CategoryCode('bar'), new Icon('bar'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(CategoryCreated::class);
    }

    function it is event()
    {
        $this->shouldImplement(Event::class);
    }
}
