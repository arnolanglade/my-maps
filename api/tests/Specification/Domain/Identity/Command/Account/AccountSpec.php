<?php

namespace Specification\MyMaps\Domain\Identity\Command\Account;

use MyMaps\Domain\Identity\Command\Account\Account;
use MyMaps\Domain\Identity\Command\Account\AccountCreated;
use MyMaps\Domain\Identity\Command\Account\AccountId;
use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Password;
use MyMaps\Domain\Identity\Command\Account\PasswordReset;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordTokenGenerated;
use MyMaps\Domain\Identity\Command\Account\Role;
use MyMaps\Domain\Identity\Command\Account\UserGrantedToNewRole;
use MyMaps\Domain\Identity\Command\Account\Username;
use PhpSpec\ObjectBehavior;
use Symfony\Component\Security\Core\User\InMemoryUser;

class AccountSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new AccountId('c011063b-f183-4977-9d0f-e1bcd255d018'),
            new Username('arn0'),
            new Email('al@gmail.com'),
            new Password('$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu'),
            Role::admin()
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
            'role' => 'ROLE_USER',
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

    function it resets password if renewal password token is generated()
    {
        $this->askForNewPassword(new RenewalPasswordToken('c011063b-f183-4977-9d0f-e1bcd255d018'));

        $this->resetPassword('newPassword1')->shouldReturn(null);

        $this->hasRecordedEvent(PasswordReset::class)->shouldReturn(true);
    }

    function it raise an error when the password is reset with renewal password token()
    {
        $this->shouldThrow(\Exception::class)->during('resetPassword', ['newPassword1']);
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
            'renewalPasswordToken' => null,
            'role' => 'ROLE_ADMIN',
        ]);
    }

    function it grant a account to another role()
    {
        $this->grantRole('ROLE_USER');

        $this->hasSameState(new Account(
            new AccountId('c011063b-f183-4977-9d0f-e1bcd255d018'),
            new Username('arn0'),
            new Email('al@gmail.com'),
            new Password('$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu'),
            Role::user()
        ))->shouldReturn(true);

        $this->hasRecordedEvent(UserGrantedToNewRole::class)->shouldReturn(true);
    }

    function it generates a renewal token if a user asks for a new password()
    {
        $this->hasRenewalPasswordToken()->shouldReturn(false);
        $this->askForNewPassword(new RenewalPasswordToken('74591f44-cff4-4539-99db-d4af02c30896'))->shouldReturn(null);
        $this->hasRecordedEvent(RenewalPasswordTokenGenerated::class)->shouldReturn(true);
        $this->hasRenewalPasswordToken()->shouldReturn(true);
    }

    function it returns true if the account has admin role()
    {
        $this->isAdmin()->shouldReturn(true);
    }

    function it returns false if the account do not have a admin role()
    {
        $this->grantRole('ROLE_USER');
        $this->isAdmin()->shouldReturn(false);
    }

    function it checks if another account has the same state()
    {
        $this->hasSameState(new Account(
            new AccountId('c011063b-f183-4977-9d0f-e1bcd255d018'),
            new Username('arn0'),
            new Email('al@gmail.com'),
            Password::fromString('Password1'),
            Role::admin())
        )->shouldReturn(true);

        $this->hasSameState(new Account(
            new AccountId('c011063b-0000-0000-0000-e1bcd255d018'),
            new Username('laure'),
            new Email('laure@gmail.com'),
            Password::fromString('Password1'),
            Role::user()
        )
        )->shouldReturn(false);
    }

    function it turns an account into a symfony user()
    {
        $this->toUser()->shouldBeLike(new InMemoryUser(
            'arn0',
            '$2y$10$JqfiXNdcuWErfiy5pAJ4O.wKsfic14RsVnVbP/rsdMJJyA9Hg9RCu',
            ['ROLE_ADMIN']
        ));
    }
}
