<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\CartographerRegistered;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Username;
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
