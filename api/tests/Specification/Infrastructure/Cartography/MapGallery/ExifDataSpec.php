<?php

namespace Specification\MyMaps\Infrastructure\Cartography\MapGallery;

use MyMaps\Infrastructure\Cartography\MapGallery\ExifData;
use PhpSpec\ObjectBehavior;

class ExifDataSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith([]);
    }

    function it is initializable()
    {
        $this->shouldHaveType(ExifData::class);
    }

    function it has a width()
    {
        $this->beConstructedWith([
            'COMPUTED' => [
                'Width' => 340,
            ],
        ]);
        $this->width()->shouldReturn(340);
    }

    function it has a height()
    {
        $this->beConstructedWith([
            'COMPUTED' => [
                'Height' => 420,
            ],
        ]);
        $this->height()->shouldReturn(420);
    }

    function it reverses the width and the height when orientation is 6()
    {
        $this->beConstructedWith([
            'COMPUTED' => [
                'Height' => 140,
                'Width' => 420,
            ],
            'Orientation' => 6
        ]);
        $this->height()->shouldReturn(420);
        $this->width()->shouldReturn(140);
    }

    function it reverses the width and the height when orientation is 8()
    {
        $this->beConstructedWith([
            'COMPUTED' => [
                'Height' => 140,
                'Width' => 420,
            ],
            'Orientation' => 8
        ]);
        $this->height()->shouldReturn(420);
        $this->width()->shouldReturn(140);
    }

    function it has a took at date()
    {
        $this->beConstructedWith([
            'DateTimeOriginal' => '2009:11:17 12:13:49'
        ]);
        $this->tookAt()->shouldReturn('2009:11:17 12:13:49');
    }

    function it does have a took at date()
    {
        $this->tookAt()->shouldReturn('');
    }
}
