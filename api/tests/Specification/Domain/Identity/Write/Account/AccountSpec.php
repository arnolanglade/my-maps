<?php

namespace Specification\MyMaps\Domain\Identity\Write\Account;

use MyMaps\Domain\Identity\Write\Account\Account;
use MyMaps\Domain\Identity\Write\Account\AccountCreated;
use MyMaps\Domain\Identity\Write\Account\AccountId;
use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\Password;
use MyMaps\Domain\Identity\Write\Account\PasswordChanged;
use MyMaps\Domain\Identity\Write\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Write\Account\RenewalPasswordTokenGenerated;
use MyMaps\Domain\Identity\Write\Account\Username;
use PhpSpec\ObjectBehavior;
use Symfony\Component\Security\Core\User\User;

class AccountSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new AccountId('c011063b-f183-4977-9d0f-e1bcd255d018'),
            new Username('arn0'),
            new Email('al@gmail.com'),
            new Password('$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu'),
            new RenewalPasswordToken('bfe583d7-9e2e-44d3-be2d-ed70f8c91d61')
        );

        $this->hasRecordedEvent(AccountCreated::class)->shouldReturn(true);
    }

    function it is initializable()
    {
        $this->shouldHaveType(Account::class);
    }

    function it creates an account()
    {
        $account = $this::create('c011063b-f183-4977-9d0f-e1bcd255d018', 'arn0', 'al@gmail.com', 'Password1');

        $account->shouldHaveType(Account::class);
        $account->hasRecordedEvent(AccountCreated::class)->shouldReturn(true);
    }

    function it creates an account from state()
    {
        $account = $this::fromState([
            'accountId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
            'username' => 'arn0',
            'email' => 'al@gmail.com',
            'password' => '$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu',
            'renewalPasswordToken' => '4b3403665fea6',
        ]);

        $account->shouldHaveType(Account::class);
        $account->areRecordedEventsEmpties()->shouldReturn(true);
    }

    function it raises an error if the given state do not has expected keys()
    {
        $this->shouldThrow(\InvalidArgumentException::class)->during('fromState', [[
            'accountId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
        ]]);
    }

    function it changes password()
    {
        $this->askForNewPassword(new RenewalPasswordToken('c011063b-f183-4977-9d0f-e1bcd255d018'));

        $this->changePassword('newPassword1')->shouldReturn(null);

        $this->hasRecordedEvent(PasswordChanged::class)->shouldReturn(true);
        $this->isRenewalPasswordTokenGenerated()->shouldReturn(false);
    }

    function it has an username()
    {
        $this->username()->shouldBeLike(new Username('arn0'));
    }

    function it turns an account into an array()
    {
        $this->toState()->shouldReturn([
            'accountId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
            'username' => 'arn0',
            'email' => 'al@gmail.com',
            'password' => '$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu',
            'renewalPasswordToken' => 'bfe583d7-9e2e-44d3-be2d-ed70f8c91d61',
        ]);
    }

    function it turns an account into an array with the given keys()
    {
        $this->toState('accountId', 'username')->shouldReturn([
            'accountId' => 'c011063b-f183-4977-9d0f-e1bcd255d018',
            'username' => 'arn0',
        ]);
    }

    function it generates a renewal token if a user asks for a new password()
    {
        $this->askForNewPassword(new RenewalPasswordToken('74591f44-cff4-4539-99db-d4af02c30896'))->shouldReturn(null);
        $this->isRenewalPasswordTokenGenerated()->shouldReturn(true);
        $this->hasRecordedEvent(RenewalPasswordTokenGenerated::class)->shouldReturn(true);

    }

    function it checks if another account has the same state()
    {
        $this->hasSameState(Account::create('c011063b-f183-4977-9d0f-e1bcd255d018', 'arn0', 'al@gmail.com', 'Password1'))->shouldReturn(true);
        $this->hasSameState(Account::create('c011063b-f183-4977-9d0f-e1bcd255d018', 'arn0', 'laure@gmail.com', 'Password1'))->shouldReturn(false);
    }

    function it turns an account into a symfony user()
    {
        $this->toUser()->shouldBeLike(new User(
            'arn0',
            '$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu',
            ['ROLE_USER']
        ));
    }
}
