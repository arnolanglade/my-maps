<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Notification;

use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\RenewalPasswordToken;
use MyMaps\Domain\Identity\Command\Account\Username;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;

final class AskForNewPasswordNotification implements Notification
{
    private Email $recipient;
    private Username $username;
    private RenewalPasswordToken $renewalPasswordToken;

    public function __construct(Email $recipient, Username $username, RenewalPasswordToken $renewalPasswordToken)
    {
        $this->recipient = $recipient;
        $this->username = $username;
        $this->renewalPasswordToken = $renewalPasswordToken;
    }

    public function isSentTo(string $recipient): bool
    {
        return $this->recipient->equals(new Email($recipient));
    }

    public function toEmail(): TemplatedEmail
    {
        return (new TemplatedEmail())
            ->from('arnaud.langlade@orange.fr')
            ->to((string) $this->recipient)
            ->subject('identity.email.askForNewPassword.subject')
            ->htmlTemplate('askForNewPassword.html.twig')
            ->context([
                'token' => (string) $this->renewalPasswordToken,
                'resetPasswordUrl' => 'reset_password',
                'username' => (string) $this->username,
            ]);
    }
}
