<?php

namespace Specification\MyMaps\Domain\Cartography\Query\Cartographer;

use MyMaps\Domain\Cartography\Query\Cartographer\Profile;
use MyMaps\Libraries\MessageBus\Query\ReadModel;
use PhpSpec\ObjectBehavior;

class ProfileSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith('Pepito', 'pepito@gmail.com', true, false);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Profile::class);
    }

    function it is a read model()
    {
        $this->shouldImplement(ReadModel::class);
    }

    function it creates a profile from state()
    {
        $map = $this::fromState([
            'username' => 'Pepito',
            'email' => 'pepito@gmail.com',
            'isAdmin' => true,
            'isPremium' => false,
        ]);

        $map->hasSameState(
            new Profile('Pepito', 'pepito@gmail.com', true, false)
        );
    }

    function it turns a profile into an normalized array()
    {
        $this->normalize()->shouldReturn([
            'username' => 'Pepito',
            'email' => 'pepito@gmail.com',
            'isAdmin' => true,
            'isPremium' => false,
        ]);
    }

    function it checks if another profile has the same state()
    {
        $this->hasSameState(new Profile('Pepito', 'pepito@gmail.com', true, false))
            ->shouldReturn(true);
        $this->hasSameState(new Profile('Pepita', 'pepito@gmail.com', false, true))
            ->shouldReturn(false);
    }
}
