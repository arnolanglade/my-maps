<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Notification;

use MyMaps\Domain\Identity\Write\Notification\Notification;
use MyMaps\Domain\Identity\Write\Notification\SendNotification;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\MailerInterface;

class SymfonyMailerSendNotification implements SendNotification
{
    private MailerInterface $mailer;

    public function __construct(MailerInterface $mailer)
    {
        $this->mailer = $mailer;
    }

    /**
     * {@inheritdoc}
     */
    public function send(Notification $notification): void
    {
        try {
            $this->mailer->send($notification->toEmail());
        } catch (TransportExceptionInterface $e) {
            throw new \RuntimeException("Cannot send email {$e->getMessage()}", 0, $e);
        }
    }
}
