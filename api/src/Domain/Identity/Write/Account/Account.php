<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account;

final class Account
{
    private AccountId $accountId;
    private Username $username;
    private Email $email;
    private Password $password;

    public function __construct(
        AccountId $accountId,
        Username $username,
        Email $email,
        Password $password
    ) {
        $this->accountId = $accountId;
        $this->username = $username;
        $this->email = $email;
        $this->password = $password;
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

    public function username(): Username
    {
        return $this->username;
    }

    public static function fromState(array $state)
    {
        $allowedKeys = ['accountId', 'username', 'email', 'password'];
        \sort($allowedKeys);

        $availableKeys = \array_keys($state);
        \sort($availableKeys);

        if ($availableKeys !== $allowedKeys) {
            $allowedKeysAsString = implode(',', $allowedKeys);
            throw new \InvalidArgumentException(
                "The given state is invalid, allowed keys are {$allowedKeysAsString}"
            );
        }

        return new self(
            new AccountId($state['accountId']),
            new Username($state['username']),
            new Email($state['email']),
            new Password($state['password'])
        );
    }
    /**
     * @return array{accountId: string, email: string, password: string}
     */
    public function toState($allowedKeys = []): array
    {
        $state = [
            'accountId' => (string) $this->accountId,
            'username' => (string) $this->username,
            'email' => (string) $this->email,
            'password' => (string) $this->password,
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
            ])) === md5(serialize([
            'accountId' => (string) $account->accountId,
            'email' => (string) $account->email,
        ]));
    }
}
