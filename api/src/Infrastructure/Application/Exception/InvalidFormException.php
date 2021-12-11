<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Exception;

use Symfony\Component\HttpFoundation\Exception\RequestExceptionInterface;
use Symfony\Component\Messenger\Exception\ValidationFailedException;
use Symfony\Component\Validator\ConstraintViolationInterface;

final class InvalidFormException extends \Exception implements RequestExceptionInterface, \Stringable
{
    private ValidationFailedException $exception;

    public function __construct(ValidationFailedException $exception)
    {
        /* @phpstan-ignore-next-line */
        parent::__construct($exception->getMessage(), $exception->getCode(), $exception);

        $this->exception = $exception;
    }

    /**
     * @return array<string, string>
     */
    public function normalize(): array
    {
        $errors = [];
        /** @var ConstraintViolationInterface $violation */
        foreach ($this->exception->getViolations() as $violation) {
            $errors[$violation->getPropertyPath()] = (string) $violation->getMessage();
        }

        return $errors;
    }

    public function __toString(): string
    {
        $errors = '';
        foreach ($this->normalize() as $property => $error) {
            $errors .= "$property: $error\n";
        }

        return $errors;
    }
}
