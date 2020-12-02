<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase;

use Behat\Behat\Context\Context;
use Symfony\Component\Validator\ConstraintViolationList;
use Symfony\Component\Validator\ConstraintViolationListInterface;
use Symfony\Component\Validator\Validator\ValidatorInterface;

class MessageValidationContext implements Context
{
    private ValidatorInterface $validator;
    private ConstraintViolationListInterface $violations;

    public function __construct(ValidatorInterface $validator)
    {
        $this->validator = $validator;
        $this->violations = new ConstraintViolationList();
    }

    public function validateMessage($message): void
    {
        $this->violations = $this->validator->validate($message);
    }

    /**
     * @Then Pepito gets the error :error
     * @Then the error :error is raised
     */
    public function PepitoGetsTheError(string $error): void
    {
        $errorsFound = false;
        foreach ($this->violations as $violationMessage) {
            $violationMessage = $violationMessage->getMessage();
            if ($error === $violationMessage) {
                $errorsFound = true;
            }
        }

        if (!$errorsFound) {
            $errorMessages = '';
            foreach ($this->violations as $violation) {
                $errorMessages .= $violation->getMessage()."\n";
            }
            throw new \Exception("The given error {$error} is not found among {$errorMessages}");
        }
    }
}
