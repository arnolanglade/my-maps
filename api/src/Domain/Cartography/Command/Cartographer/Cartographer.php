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
        private IsAdmin $isAdmin
    ) {
        $this->recordEvent(new CartographerRegistered($username, $email, $isAdmin));
    }

    /**
     * @param array{username: string, email: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State($state, ['username', 'email', 'isAdmin', 'isPremium']))
            ->toObject(function (array $state) {
                $cartographer = new self(
                    new Username($state['username']),
                    new Email($state['email']),
                    new IsPremium($state['isPremium']),
                    new IsAdmin($state['isAdmin']),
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
            new IsAdmin($isAdmin),
        );
    }

    public function toggleCartographerPremiumStatus(bool $isPremium): void
    {
        $this->isPremium = new IsPremium($isPremium);
    }

    public function isAdmin(): bool
    {
        return $this->isAdmin->toState();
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
            'isAdmin' => $this->isAdmin->toState(),
        ];
    }

    public function hasSameState(Cartographer $cartographer): bool
    {
        return
            $this->email == $cartographer->email &&
            $this->username == $cartographer->username &&
            $this->isAdmin == $cartographer->isAdmin &&
            $this->isPremium == $cartographer->isPremium
        ;
    }
}
