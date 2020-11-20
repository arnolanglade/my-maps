<?php

namespace Specification\MyMaps\Domain\Cartography\Cartographer;

use MyMaps\Domain\Cartography\Cartographer\Cartographer;
use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\Username;
use PhpSpec\ObjectBehavior;

class CartographerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new Username('Pepito'), new Email('pepito@gmail.com'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(Cartographer::class);
    }

    function it register a cartographer()
    {
        $this::register('Pepito', 'pepito@gmail.com')
            ->shouldBeLike(new Cartographer(new Username('Pepito'), new Email('pepito@gmail.com')));
    }
}
