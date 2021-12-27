<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Security;

use MyMaps\Domain\Identity\Command\Account\Accounts;
use MyMaps\Domain\Identity\Command\Account\UnknownAccount;
use MyMaps\Domain\Identity\Command\Account\Username;
use Symfony\Component\Security\Core\Exception\UserNotFoundException;
use Symfony\Component\Security\Core\User\InMemoryUser;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Security\Core\User\UserProviderInterface;

final class UserProvider implements UserProviderInterface
{
    public function __construct(private Accounts $accounts)
    {
    }

    /**
     * {@inheritdoc}
     */
    public function loadUserByIdentifier(string $username): UserInterface
    {
        try {
            $account = $this->accounts->getByUsername(new Username($username));

            return $account->toUser();
        } catch (\Throwable) {
            throw new UserNotFoundException();
        }
    }

    /**
     * {@inheritdoc}
     */
    public function loadUserByUsername(string $username)
    {
        return $this->loadUserByIdentifier($username);
    }

    /**
     * {@inheritdoc}
     */
    public function refreshUser(UserInterface $user): UserInterface
    {
        try {
            $account = $this->accounts->getByUsername(new Username($user->getUserIdentifier()));

            return $account->toUser();
        } catch (UnknownAccount) {
            throw new UserNotFoundException();
        }
    }

    /**
     * {@inheritdoc}
     */
    public function supportsClass(string $class): bool
    {
        return InMemoryUser::class === $class;
    }
}
