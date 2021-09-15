<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\CategoryIconChanged;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Icon;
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
