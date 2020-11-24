<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Command\Account;

use MyMaps\Libraries\MessageBus\PrivateMessageRecorderCapabilities;
use Symfony\Component\Security\Core\User\User;
use Symfony\Component\Security\Core\User\UserInterface;

final class Account
{
    use PrivateMessageRecorderCapabilities;

    private AccountId $accountId;
    private Username $username;
    private Email $email;
    private Password $password;
    private ?RenewalPasswordToken $renewalPasswordToken = null;

    public function __construct(
        AccountId $accountId,
        Username $username,
        Email $email,
        Password $password,
        ?RenewalPasswordToken $renewalPasswordToken = null
    ) {
        $this->accountId = $accountId;
        $this->username = $username;
        $this->email = $email;
        $this->password = $password;
        $this->renewalPasswordToken = $renewalPasswordToken;

        $this->recordEvent(new AccountCreated(
            $accountId,
            $username,
            $email,
            $password
        ));
    }

    public static function create(string $accountId, string $username, string $email, string $password): self
    {
        return new self(
            new AccountId($accountId),
            new Username($username),
            new Email($email),
            Password::fromString($password)
        );
    }

    /**
     * @param array{accountId: string, username: string, email: string, password:string, renewalPasswordToken: string|null} $state
     */
    public static function fromState(array $state): self
    {
        $allowedKeys = ['accountId', 'username', 'email', 'password', 'renewalPasswordToken'];
        \Safe\sort($allowedKeys);

        $availableKeys = \array_keys($state);
        \Safe\sort($availableKeys);

        if ($availableKeys !== $allowedKeys) {
            $allowedKeysAsString = implode(', ', $allowedKeys);
            $availableKeysAsString = implode(', ', $availableKeys);
            throw new \InvalidArgumentException("The given state is invalid, allowed keys are {$allowedKeysAsString}, given {$availableKeysAsString}");
        }

        $account = new self(
            new AccountId($state['accountId']),
            new Username($state['username']),
            new Email($state['email']),
            new Password($state['password']),
            null === $state['renewalPasswordToken'] ? null : new RenewalPasswordToken($state['renewalPasswordToken'])
        );

        $account->eraseRecordedEvents();

        return $account;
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
     * @return array<string, string|null>
     */
    public function toState(string ...$allowedKeys): array
    {
        $state = [
            'accountId' => (string) $this->accountId,
            'username' => (string) $this->username,
            'email' => (string) $this->email,
            'password' => (string) $this->password,
            'renewalPasswordToken' => null === $this->renewalPasswordToken ? null : (string) $this->renewalPasswordToken,
        ];

        if ([] === $allowedKeys) {
            return $state;
        }

        foreach ($state as $key => $value) {
            if (!in_array($key, $allowedKeys)) {
                unset($state[$key]);
            }
        }

        return $state;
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

    public function toUser(): UserInterface
    {
        return new User((string) $this->username, (string) $this->password, ['ROLE_USER']);
    }
}
