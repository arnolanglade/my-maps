<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Asset;

use MyMaps\Domain\Cartography\Command\Map\Asset\ExifData;
use PhpSpec\ObjectBehavior;

class ExifDataSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(340, 500, new \Safe\DateTimeImmutable('now'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(ExifData::class);
    }

    function it has a width()
    {
        $this->beConstructedThrough('fromArray', [[
            'COMPUTED' => [
                'Height' => 420,
                'Width' => 340,
            ],
            'Orientation' => 1,
            'DateTimeOriginal' => '2009:11:17 12:13:49',
        ]]);
        $this->width()->shouldReturn(340);
    }

    function it has a height()
    {
        $this->beConstructedThrough('fromArray', [[
            'COMPUTED' => [
                'Height' => 420,
                'Width' => 420,
            ],
            'Orientation' => 1,
            'DateTimeOriginal' => '2009:11:17 12:13:49',
        ]]);
        $this->height()->shouldReturn(420);
    }

    function it reverses the width and the height when orientation is 6()
    {
        $this->beConstructedThrough('fromArray', [[
            'COMPUTED' => [
                'Height' => 140,
                'Width' => 420,
            ],
            'Orientation' => 6,
            'DateTimeOriginal' => '2009:11:17 12:13:49',
        ]]);
        $this->height()->shouldReturn(420);
        $this->width()->shouldReturn(140);
    }

    function it reverses the width and the height when orientation is 8()
    {
        $this->beConstructedThrough('fromArray', [[
            'COMPUTED' => [
                'Height' => 140,
                'Width' => 420,
            ],
            'Orientation' => 8,
            'DateTimeOriginal' => '2009:11:17 12:13:49'
        ]]);
        $this->height()->shouldReturn(420);
        $this->width()->shouldReturn(140);
    }

    function it has a took at date()
    {
        $this->beConstructedThrough('fromArray', [[
            'COMPUTED' => [
                'Height' => 140,
                'Width' => 420,
            ],
            'Orientation' => 1,
            'DateTimeOriginal' => '2009:11:17 12:13:49',
        ]]);
        $this->tookAt()->shouldBeLike(new \Safe\DateTimeImmutable('2009:11:17 12:13:49'));
    }

    function it does have a took at date()
    {
        $this->tookAt()->format('Y-m-d H:i')->shouldReturn(
            (new \Safe\DateTimeImmutable('now'))->format('Y-m-d H:i')
        );
    }
}
