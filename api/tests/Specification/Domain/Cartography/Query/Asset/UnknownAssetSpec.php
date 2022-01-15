<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Asset;

use MyMaps\Domain\Cartography\Query\Asset\UnknownAsset;
use PhpSpec\ObjectBehavior;

class UnknownAssetSpec extends ObjectBehavior
{
    function it is initializable()
    {
        $this->shouldHaveType(UnknownAsset::class);
    }

    function it is an exception()
    {
        $this->shouldHaveType(\Exception::class);
    }

    function it builds an exception with an asset id()
    {
        $this::withAssetId('20caa551-a525-4d6c-b8ee-0529cf79652b')
            ->getMessage()
            ->shouldReturn("There is no asset with the id '20caa551-a525-4d6c-b8ee-0529cf79652b'");
    }
}
