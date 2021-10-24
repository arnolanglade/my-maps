<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\CartographerRegistered;
use MyMaps\Domain\Cartography\Command\Cartographer\Email;
use MyMaps\Domain\Cartography\Command\Cartographer\IsAdmin;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use PhpSpec\ObjectBehavior;

class CartographerRegisteredSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new Username('Pepito'),
            new Email('pepito@gmail.com'),
            IsAdmin::yes()
        );
    }

    function it is initializable()
    {
        $this->shouldHaveType(CartographerRegistered::class);
    }
}
