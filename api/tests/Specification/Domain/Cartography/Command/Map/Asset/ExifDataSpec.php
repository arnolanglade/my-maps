<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Map\Asset;

use MyMaps\Domain\Cartography\Command\Map\Asset\ExifData;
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

    function it builds exif data from an array()
    {
        $this::fromArray([
            'COMPUTED' => [
                'Width' => 200,
                'Height' => 300,
            ],
            'DateTimeOriginal' => '15-12-2022'
        ])->shouldBeLike(new ExifData([
            'COMPUTED' => [
                'Width' => 200,
                'Height' => 300,
            ],
            'DateTimeOriginal' => '15-12-2022'
        ]));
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
        $this->tookAt()->shouldBeLike(new \Safe\DateTimeImmutable('2009:11:17 12:13:49'));
    }

    function it does have a took at date()
    {
        $this->tookAt()->format('Y-m-d H:i')->shouldReturn(
            (new \Safe\DateTimeImmutable('now'))->format('Y-m-d H:i')
        );
    }
}
