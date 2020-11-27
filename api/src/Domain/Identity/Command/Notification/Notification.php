<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Notification;

use Symfony\Bridge\Twig\Mime\TemplatedEmail;

interface Notification
{
    public function toEmail(): TemplatedEmail;

    public function isSentTo(string $recipient): bool;
}
