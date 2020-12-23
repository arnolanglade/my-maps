<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\ValidationRule;

use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class OnlyCartographyCanCreateMapValidator extends ConstraintValidator
{
    private Cartographers $cartographers;

    public function __construct(Cartographers $cartographers)
    {
        $this->cartographers = $cartographers;
    }

    /**
     * {@inheritdoc}
     */
    public function validate($cartographer, Constraint $constraint): void
    {
        if (!$constraint instanceof OnlyCartographyCanCreateMap) {
            throw new UnexpectedTypeException($constraint, OnlyCartographyCanCreateMap::class);
        }

        try {
            $this->cartographers->get(new Username($cartographer));
        } catch (UnknownCartographer $exception) {
            $this->context->buildViolation('cartographer.onlyCartographerCanCreateMap')
                ->addViolation();
        }
    }
}
