<?php

namespace Specification\MyMaps\Domain\Identity\Command\Notification;

use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Username;
use MyMaps\Domain\Identity\Command\Notification\AccountCreatedNotification;
use MyMaps\Domain\Identity\Command\Notification\Notification;
use PhpSpec\ObjectBehavior;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;

class AccountCreatedNotificationSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new Email('al@gmail.com'),
            new Username('arn0'),
        );
    }
    function it is initializable()
    {
        $this->shouldHaveType(AccountCreatedNotification::class);
    }

    function it is a message()
    {
        $this->shouldImplement(Notification::class);
    }

    function it check an email belongs to recipients()
    {
        $this->isSentTo('al@gmail.com')->shouldReturn(true);
    }

    function it turns a notification into email()
    {
        $this->toEmail()->shouldBeLike((new TemplatedEmail())
            ->from('arnaud.langlade@orange.fr')
            ->to('al@gmail.com')
            ->subject('identity.email.accountCreated.subject')
            ->htmlTemplate('accountCreated.html.twig')
            ->context([
                'username' => 'arn0',
            ])
        );
    }
}
