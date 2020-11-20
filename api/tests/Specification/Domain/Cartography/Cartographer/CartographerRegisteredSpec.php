<?php

namespace Specification\MyMaps\Domain\Cartography\Cartographer;

use MyMaps\Domain\Cartography\Cartographer\CartographerRegistered;
use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\Username;
use PhpSpec\ObjectBehavior;

class CartographerRegisteredSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new Username('Pepito'), new Email('pepito@gmail.com'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(CartographerRegistered::class);
    }
}
