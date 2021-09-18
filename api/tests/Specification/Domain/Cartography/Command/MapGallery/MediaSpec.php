<?php

namespace Specification\MyMaps\Domain\Cartography\Command\MapGallery;

use MyMaps\Domain\Cartography\Command\MapGallery\Media;
use PhpSpec\ObjectBehavior;

class MediaSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('path');
    }

    function it is initializable()
    {
        $this->shouldHaveType(Media::class);
    }
}
