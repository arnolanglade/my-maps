<?php

namespace Specification\MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Cartography\Command\Cartographer\Cartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\CartographerRegistered;
use MyMaps\Domain\Cartography\Command\Cartographer\Email;
use MyMaps\Domain\Cartography\Command\Cartographer\IsPremium;
use MyMaps\Domain\Cartography\Command\Cartographer\IsAdmin;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use PhpSpec\ObjectBehavior;

class CartographerSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new Username('Pepito'),
            new Email('pepito@gmail.com'),
            IsPremium::yes(),
            IsAdmin::yes()
        );

        $this->hasRecordedEvent(CartographerRegistered::class)->shouldReturn(true);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Cartographer::class);
    }

    function it register a cartographer()
    {
        $this::register('Pepito', 'pepito@gmail.com', true)
            ->shouldBeLike(new Cartographer(
                new Username('Pepito'),
                new Email('pepito@gmail.com'),
                IsPremium::no(),
                IsAdmin::yes()
            ));
    }

    function it turns an cartographer into an array()
    {
        $this->toState()->shouldReturn([
            'username' => 'Pepito',
            'email' => 'pepito@gmail.com',
            'isPremium' => true,
            'isAdmin' => true,
        ]);
    }

    function it creates an cartographer from state()
    {
        $account = $this::fromState([
            'username' => 'Pepito',
            'email' => 'pepito@gmail.com',
            'isPremium' => true,
            'isAdmin' => true,
        ]);

        $account->hasSameState(new Cartographer(
            new Username('Pepito'),
            new Email('pepito@gmail.com'),
            IsPremium::yes(),
            IsAdmin::yes(),
        ))->shouldReturn(true);
        $account->areRecordedEventsEmpties()->shouldReturn(true);
    }

    function it checks if cartographer is an admin()
    {
        $this->isAdmin()->shouldReturn(true);
    }

    function it grant a premium cartographer()
    {
        $this->toggleCartographerPremiumStatus(false);
        $this->isPremium()->shouldReturn(false);
    }

    function it checks if cartographer is a premium cartographer()
    {
        $this->isPremium()->shouldReturn(true);
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[]]);
    }

    function it checks if another account has the same state()
    {
        $this->hasSameState(new Cartographer(
            new Username('Pepito'),
            new Email('pepito@gmail.com'),
            IsPremium::yes(),
            IsAdmin::yes()
        ))->shouldReturn(true);

        $this->hasSameState(new Cartographer(
            new Username('arn0'),
            new Email('arn0@gmail.com'),
            IsPremium::no(),
            IsAdmin::no()
        ))->shouldReturn(false);
    }
}
