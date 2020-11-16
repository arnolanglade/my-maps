<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Notification;

use MyMaps\Domain\Identity\Write\Account\Email;
use MyMaps\Domain\Identity\Write\Account\Username;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;

final class AskForNewPasswordNotification implements Notification
{
    private Email $recipient;
    private Username $username;

    public function __construct(Email $recipient, Username $username)
    {
        $this->recipient = $recipient;
        $this->username = $username;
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
                'changePasswordUrl' => 'change_password',
                'username' => (string) $this->username,
            ]);
    }
}
