<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Cartographer;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;

final class Cartographer
{
    use EventRecorderCapabilities;

    public function __construct(
        private Username $username,
        private Email $email,
        private IsPremium $isPremium,
        private Role $role
    ) {
        $this->recordEvent(new CartographerRegistered($username, $email, $role));
    }

    /**
     * @param array{username: string, email: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['username', 'email', 'isAdmin', 'isPremium']))
            ->toObject(function (array $state) {
                $cartographer = new self(
                    new Username($state['username']),
                    new Email($state['email']),
                    new IsPremium($state['isPremium']),
                    new Role((bool) $state['isAdmin']),
                );
                $cartographer->eraseRecordedEvents();

                return $cartographer;
            });
    }

    public static function register(string $username, string $email, bool $isAdmin): self
    {
        return new self(
            new Username($username),
            new Email($email),
            IsPremium::no(),
            new Role($isAdmin),
        );
    }

    public function grantToPremiumCartographer(): void
    {
        $this->isPremium = IsPremium::yes();
    }

    public function isAdmin(): bool
    {
        return (bool) ((string) $this->role);
    }

    public function isPremium(): bool
    {
        return $this->isPremium->toState();
    }

    /**
     * @return array{username: string, email: string}
     */
    public function toState(): array
    {
        return [
            'username' => (string) $this->username,
            'email' => (string) $this->email,
            'isPremium' => $this->isPremium->toState(),
            'isAdmin' => (string) $this->role,
        ];
    }

    public function hasSameState(Cartographer $cartographer): bool
    {
        return
            $this->email == $cartographer->email &&
            $this->username == $cartographer->username &&
            $this->role == $cartographer->role &&
            $this->isPremium == $cartographer->isPremium
        ;
    }
}
