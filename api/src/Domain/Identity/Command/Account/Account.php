<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use MyMaps\Libraries\MessageBus\Command\EventRecorderCapabilities;
use MyMaps\Libraries\State;
use Symfony\Component\Security\Core\User\InMemoryUser;
use Symfony\Component\Security\Core\User\UserInterface;

final class Account
{
    use EventRecorderCapabilities;

    public function __construct(
        private AccountId $accountId,
        private Username $username,
        private Email $email,
        private Password $password,
        private Role $role,
        private ?RenewalPasswordToken $renewalPasswordToken = null
    ) {
        $this->recordEvent(new AccountCreated(
            $accountId,
            $username,
            $email,
            $password,
            $role
        ));
    }

    public static function create(
        string $accountId,
        string $username,
        string $email,
        string $password,
    ): self {
        return new self(
            new AccountId($accountId),
            new Username($username),
            new Email($email),
            Password::fromString($password),
            Role::user(),
        );
    }

    /**
     * @param array{accountId: string, username: string, email: string, password:string, renewalPasswordToken: string|null, role: string} $state
     */
    public static function fromState(array $state): self
    {
        /* @phpstan-ignore-next-line */
        return (new State($state, ['accountId', 'username', 'email', 'password', 'renewalPasswordToken', 'role']))
            ->toObject(function (array $state) {
                $account = new self(
                    new AccountId($state['accountId']),
                    new Username($state['username']),
                    new Email($state['email']),
                    new Password($state['password']),
                    new Role($state['role']),
                    null === $state['renewalPasswordToken'] ? null : new RenewalPasswordToken($state['renewalPasswordToken'])
                );

                $account->eraseRecordedEvents();

                return $account;
            });
    }

    public function username(): Username
    {
        return $this->username;
    }

    public function askForNewPassword(RenewalPasswordToken $renewalPasswordToken): void
    {
        $this->renewalPasswordToken = $renewalPasswordToken;

        $this->recordEvent(new RenewalPasswordTokenGenerated(
            $this->accountId,
            $this->username,
            $this->email,
            $this->renewalPasswordToken
        ));
    }

    /**
     * @throws \Exception
     */
    public function resetPassword(string $password): void
    {
        if (null === $this->renewalPasswordToken) {
            throw new \Exception('You need a renewal password token to reset your password');
        }

        $this->renewalPasswordToken = null;
        $oldPassword = $this->password;
        $this->password = Password::fromString($password);

        $this->recordEvent(new PasswordReset($this->accountId, $this->username, $this->password, $oldPassword));
    }

    public function grantRole(string $role): void
    {
        $this->role = new Role($role);

        $this->recordEvent(new UserGrantedToNewRole($this->accountId, $this->role));
    }

    public function isAdmin(): bool
    {
        return 'ROLE_ADMIN' === (string) $this->role;
    }

    /**
     * @return array{accountId: string, username: string, email: string, password:string, renewalPasswordToken: string|null, role: string}
     */
    public function toState(): array
    {
        return [
            'accountId' => (string) $this->accountId,
            'username' => (string) $this->username,
            'email' => (string) $this->email,
            'password' => (string) $this->password,
            'renewalPasswordToken' => null === $this->renewalPasswordToken ? null : (string) $this->renewalPasswordToken,
            'role' => (string) $this->role,
        ];
    }

    public function toUser(): UserInterface
    {
        return new InMemoryUser(
            (string) $this->username,
            (string) $this->password,
            $this->role->toSymfonyRole()
        );
    }

    public function hasSameState(Account $account): bool
    {
        return
            $this->accountId == $account->accountId &&
            $this->email == $account->email &&
            $this->username == $account->username &&
            $this->role == $account->role
        ;
    }

    public function hasRenewalPasswordToken(): bool
    {
        return null !== $this->renewalPasswordToken;
    }
}
