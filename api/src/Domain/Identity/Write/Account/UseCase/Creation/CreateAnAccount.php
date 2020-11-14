<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase\Creation;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"CreateAnAccount", "Business"})
 * @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule\Superficial\BothPasswordShouldMatch", "validate"})
 */
final class CreateAnAccount
{
    public string $accountId;
    /**
     * @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule\Superficial\UsernameShouldBeValid", "validate"})
     * @MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule\UsernameShouldBeUnique(groups={"Business"})
     */
    private string $username;
    /** @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule\Superficial\EmailShouldBeValid", "validate"}) */
    private string $email;
    /** @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\Creation\ValidationRule\Superficial\PasswordShouldBeValid", "validate"}) */
    private string $password;
    private string $secondPassword;

    public function __construct(
        string $accountId = '',
        string $username = '',
        string $email = '',
        string $password = '',
        string $secondPassword = ''
    ) {
        $this->accountId = $accountId;
        $this->email = $email;
        $this->password = $password;
        $this->secondPassword = $secondPassword;
        $this->username = $username;
    }

    public function accountId(): string
    {
        return $this->accountId;
    }

    public function username(): string
    {
        return $this->username;
    }

    public function email(): string
    {
        return $this->email;
    }

    public function password(): string
    {
        return $this->password;
    }

    public function secondPassword(): string
    {
        return $this->secondPassword;
    }
}
