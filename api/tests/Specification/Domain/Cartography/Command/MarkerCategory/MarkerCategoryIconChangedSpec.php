<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryIconChanged;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Icon;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class MarkerCategoryIconChangedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new MarkerCategoryCode('bar'), new Icon('bar'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerCategoryIconChanged::class);
    }

    function it is an event()
    {
        $this->shouldImplement(Event::class);
    }
}
