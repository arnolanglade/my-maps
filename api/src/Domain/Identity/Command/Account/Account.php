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

    private AccountId $accountId;
    private Username $username;
    private Email $email;
    private Password $password;
    private ?RenewalPasswordToken $renewalPasswordToken;
    private Role $role;

    public function __construct(
        AccountId $accountId,
        Username $username,
        Email $email,
        Password $password,
        Role $role,
        ?RenewalPasswordToken $renewalPasswordToken = null
    ) {
        $this->accountId = $accountId;
        $this->username = $username;
        $this->email = $email;
        $this->password = $password;
        $this->role = $role;
        $this->renewalPasswordToken = $renewalPasswordToken;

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
        bool $isAdmin
    ): self {
        return new self(
            new AccountId($accountId),
            new Username($username),
            new Email($email),
            Password::fromString($password),
            new Role($isAdmin)
        );
    }

    /**
     * @param array{accountId: string, username: string, email: string, password:string, renewalPasswordToken: string|null, isAdmin: string} $state
     */
    public static function fromState(array $state): self
    {
        return (new State($state, ['accountId', 'username', 'email', 'password', 'renewalPasswordToken', 'isAdmin']))
            ->toObject(function (array $state) {
                $account = new self(
                    new AccountId($state['accountId']),
                    new Username($state['username']),
                    new Email($state['email']),
                    new Password($state['password']),
                    new Role((bool) $state['isAdmin']),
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

    /**
     * @return array{accountId: string, username: string, email: string, password:string, renewalPasswordToken: string|null, isAdmin: string}
     */
    public function toState(): array
    {
        return [
            'accountId' => (string) $this->accountId,
            'username' => (string) $this->username,
            'email' => (string) $this->email,
            'password' => (string) $this->password,
            'renewalPasswordToken' => null === $this->renewalPasswordToken ? null : (string) $this->renewalPasswordToken,
            'isAdmin' => (string) $this->role,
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
        return md5(serialize([
                'accountId' => (string) $this->accountId,
                'email' => (string) $this->email,
                'username' => (string) $this->username,
            ])) === md5(serialize([
            'accountId' => (string) $account->accountId,
            'email' => (string) $account->email,
            'username' => (string) $account->username,
        ]));
    }
}
