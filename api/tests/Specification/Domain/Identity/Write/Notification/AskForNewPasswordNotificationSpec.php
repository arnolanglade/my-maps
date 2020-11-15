<?php

namespace Specification\MyMaps\Domain\Identity\Write\Notification;

use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Write\Notification\Notification;
use PhpSpec\ObjectBehavior;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Symfony\Component\Mime\Address;

class AskForNewPasswordNotificationSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(new Email('al@gmail.com'));
    }

    function it is initializable()
    {
        $this->shouldHaveType(AskForNewPasswordNotification::class);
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
            ->from('no-reply@my-maps.com')
            ->to(new Address('al@gmail.com'))
            ->subject('identity.email.askForNewPassword.subject')
            ->htmlTemplate('emails/askForNewPassword.html.twig')
            ->context([
                'url' => '????',
            ]));
    }
}
