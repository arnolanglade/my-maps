<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Category;

use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Category\CategoryIconChanged;
use MyMaps\Domain\Cartography\Command\Category\Icon;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class CategoryIconChangedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new CategoryCode('bar'), new Icon('bar'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(CategoryIconChanged::class);
    }

    function it is an event()
    {
        $this->shouldImplement(Event::class);
    }
}
