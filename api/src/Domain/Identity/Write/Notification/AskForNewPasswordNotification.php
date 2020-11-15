<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Notification;

use MyMaps\Domain\Identity\Write\Account\Email;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Symfony\Component\Mime\Address;

final class AskForNewPasswordNotification implements Notification
{
    private Email $recipient;

    public function __construct(Email $recipient)
    {
        $this->recipient = $recipient;
    }

    public function isSentTo(string $recipient): bool
    {
        return $this->recipient->equals(new Email($recipient));
    }

    public function toEmail(): TemplatedEmail
    {
        return (new TemplatedEmail())
            ->from('no-reply@my-maps.com')
            ->to(new Address((string) $this->recipient))
            ->subject('identity.email.ashForNewPassword.subject')
            ->htmlTemplate('emails/ashForNewPassword.html.twig')
            ->context([
                'url' => '????',
            ]);
    }
}
