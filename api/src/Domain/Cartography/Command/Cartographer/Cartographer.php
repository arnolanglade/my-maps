<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;
use phpDocumentor\Reflection\Types\Boolean;

final class Cartographer
{
    use EventRecorderCapabilities;

    private Username $username;
    private Email $email;
    private Role $role;

    public function __construct(
        Username $username,
        Email $email,
        Role $role
    ) {
        $this->username = $username;
        $this->email = $email;
        $this->role = $role;

        $this->recordEvent(new CartographerRegistered($username, $email, $role));
    }

    /**
     * @param array{username: string, email: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['username', 'email', 'isAdmin']))
            ->toObject(function (array $state) {
                $cartographer = new self(
                    new Username($state['username']),
                    new Email($state['email']),
                    new Role((bool) $state['isAdmin'])
                );
                $cartographer->eraseRecordedEvents();

                return $cartographer;
            });
    }

    public static function register(string $username, string $email, bool $isAdmin): self
    {
        return new self(new Username($username), new Email($email), new Role($isAdmin));
    }

    public function isAdmin(): bool
    {
        return (bool) ((string) $this->role);
    }

    /**
     * @return array{username: string, email: string}
     */
    public function toState(): array
    {
        return [
            'username' => (string) $this->username,
            'email' => (string) $this->email,
            'isAdmin' => (string) $this->role,
        ];
    }

    public function hasSameState(Cartographer $cartographer): bool
    {
        return md5(serialize([
                'email' => (string) $this->email,
                'username' => (string) $this->username,
                'role' => (string) $this->role,
            ])) === md5(serialize([
                'email' => (string) $cartographer->email,
                'username' => (string) $cartographer->username,
                'role' => (string) $cartographer->role,
            ]));
    }
}
