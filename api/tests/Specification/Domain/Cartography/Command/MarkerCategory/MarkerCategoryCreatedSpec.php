<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MarkerCategory;

use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCreated;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Color;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Icon;
use MyMaps\Libraries\MessageBus\Command\Event;
use PhpSpec\ObjectBehavior;

class MarkerCategoryCreatedSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new MarkerCategoryCode('bar'), new Icon('bar'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(MarkerCategoryCreated::class);
    }

    function it is event()
    {
        $this->shouldImplement(Event::class);
    }
}
