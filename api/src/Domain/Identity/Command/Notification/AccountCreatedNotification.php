<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Notification;

use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Username;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;

final class AccountCreatedNotification implements Notification
{
    private Email $recipient;
    private Username $username;

    public function __construct(Email $recipient, Username $username)
    {
        $this->recipient = $recipient;
        $this->username = $username;
    }

    public function toEmail(): TemplatedEmail
    {
        return (new TemplatedEmail())
            ->from('arnaud.langlade@orange.fr')
            ->to((string) $this->recipient)
            ->subject('identity.email.accountCreated.subject')
            ->htmlTemplate('accountCreated.html.twig')
            ->context([
                'username' => (string) $this->username,
            ]);
    }

    public function isSentTo(string $recipient): bool
    {
        return $this->recipient->equals(new Email($recipient));
    }
}
