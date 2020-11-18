<?php

namespace Specification\MyMaps\Domain\Identity\Write\Notification;

use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Write\Account\Username;
use MyMaps\Domain\Identity\Write\Notification\AskForNewPasswordNotification;
use MyMaps\Domain\Identity\Write\Notification\Notification;
use PhpSpec\ObjectBehavior;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Symfony\Component\Mime\Address;

class AskForNewPasswordNotificationSpec extends ObjectBehavior
{
    function let()
    {
        $this->beConstructedWith(
            new Email('al@gmail.com'),
            new Username('arn0'),
            new RenewalPasswordToken('6b3918ae-2f15-4310-a6cb-99a0bcc63f85'),
        );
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
            ->from('arnaud.langlade@orange.fr')
            ->to('al@gmail.com')
            ->subject('identity.email.askForNewPassword.subject')
            ->htmlTemplate('askForNewPassword.html.twig')
            ->context([
                'token' => '6b3918ae-2f15-4310-a6cb-99a0bcc63f85',
                'changePasswordUrl' => 'reset_password',
                'username' => 'arn0',
            ]));
    }
}
