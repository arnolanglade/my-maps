<?php

declare(strict_types=1);

namespace MyMaps\Domain\Identity\Write\Account\UseCase;

use Symfony\Component\Validator\Constraints as Assert;

/**
 * @Assert\GroupSequence({"CreateAnAccount", "Business"})
 * @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule\BothPasswordShouldMatch", "validate"})
 */
final class CreateAnAccount
{
    public string $accountId;
    /** @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule\UsernameShouldHaveValidFormat", "validate"}) */
    public string $username;
    /**
     * @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule\EmailShouldHaveValidFormat", "validate"})
     * @MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule\EmailShouldBeUnique(groups={"Business"})
     */
    public string $email;
    /** @Assert\Callback({"MyMaps\Domain\Identity\Write\Account\UseCase\ValidationRule\PasswordShouldHaveValidFormat", "validate"}) */
    public string $password;
    public string $secondPassword;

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
