<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Domain\Identity\Command\Account\Email;
use MyMaps\Domain\Identity\Command\Account\Username;
use MyMaps\Libraries\MessageBus\PrivateMessageRecorderCapabilities;

final class Cartographer
{
    use PrivateMessageRecorderCapabilities;

    private Username $username;
    private Email $email;

    public function __construct(Username $username, Email $email)
    {
        $this->username = $username;
        $this->email = $email;

        $this->recordEvent(new CartographerRegistered($username, $email));
    }

    public static function register(string $username, string $email): self
    {
        return new self(new Username($username), new Email($email));
    }

    /**
     * @param array{username: string, email: string} $state
     */
    public static function fromState(array $state): self
    {
        $allowedKeys = ['username', 'email'];
        \Safe\sort($allowedKeys);

        $availableKeys = \array_keys($state);
        \Safe\sort($availableKeys);

        if ($availableKeys !== $allowedKeys) {
            $allowedKeysAsString = implode(', ', $allowedKeys);
            $availableKeysAsString = implode(', ', $availableKeys);
            throw new \InvalidArgumentException("The given state is invalid, allowed keys are {$allowedKeysAsString}, given {$availableKeysAsString}");
        }

        $cartographer = new self(new Username($state['username']), new Email($state['email']));
        $cartographer->eraseRecordedEvents();

        return $cartographer;
    }

    /**
     * @return array{username: string, email: string}
     */
    public function toState(): array
    {
        return [
            'username' => (string) $this->username,
            'email' => (string) $this->email,
        ];
    }

    public function hasSameState(Cartographer $cartographer): bool
    {
        return md5(serialize([
                'email' => (string) $this->email,
                'username' => (string) $this->username,
            ])) === md5(serialize([
                'email' => (string) $cartographer->email,
                'username' => (string) $cartographer->username,
            ]));
    }
}
