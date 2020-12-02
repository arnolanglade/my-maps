<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Cartographer
{
    use EventRecorderCapabilities;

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
        return (new State($state, ['username', 'email']))
            ->toObject(function (array $state) {
                $cartographer = new self(new Username($state['username']), new Email($state['email']));
                $cartographer->eraseRecordedEvents();

                return $cartographer;
            });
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
