<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Notification;

use MyMaps\Domain\Identity\Command\Notification\Notification;
use MyMaps\Domain\Identity\Command\Notification\SendNotification;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Contracts\Translation\TranslatorInterface;

class SymfonyMailerSendNotification implements SendNotification
{
    private MailerInterface $mailer;
    private TranslatorInterface $translator;

    public function __construct(MailerInterface $mailer, TranslatorInterface $translator)
    {
        $this->mailer = $mailer;
        $this->translator = $translator;
    }

    /**
     * {@inheritdoc}
     */
    public function send(Notification $notification): void
    {
        try {
            $email = $notification->toEmail();
            if (null !== $subject = $email->getSubject()) {
                // We need to translate the subject
                $email->subject($this->translator->trans($subject));
            }
            $this->mailer->send($email);
        } catch (TransportExceptionInterface $e) {
            throw new \RuntimeException("Cannot send email {$e->getMessage()}", 0, $e);
        }
    }
}
