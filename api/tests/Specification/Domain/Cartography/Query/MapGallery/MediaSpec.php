<?php

namespace Specification\MyMaps\Domain\Cartography\Query\MapGallery;

use MyMaps\Domain\Cartography\Query\MapGallery\Media;
use PhpSpec\ObjectBehavior;

class MediaSpec extends ObjectBehavior
{
    private $content;

    function let()
    {
        $this->content = tmpfile();
        $this->beConstructedWith('image/jpeg', 100, $this->content);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Media::class);
    }

    function it normalizes a media()
    {
        $this->normalize()->shouldReturn([
            'Content-Transfer-Encoding' => 'binary',
            'Content-Type' => 'image/jpeg',
            'Content-Length' => 100,
        ]);
    }

    function it has a content()
    {
        $this->content()->shouldReturn($this->content);
    }

    function letGo()
    {
        fclose($this->content);
    }
}
