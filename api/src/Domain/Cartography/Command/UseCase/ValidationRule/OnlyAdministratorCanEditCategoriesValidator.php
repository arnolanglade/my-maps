<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\UseCase\ValidationRule;

use MyMaps\Domain\AdministratorAwareMessage;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class OnlyAdministratorCanEditCategoriesValidator extends ConstraintValidator
{
    public function __construct(private Cartographers $cartographers)
    {
    }

    /**
     * @param AdministratorAwareMessage $command
     */
    public function validate($command, Constraint $constraint): void
    {
        if (!$constraint instanceof OnlyAdministratorCanEditCategories) {
            throw new UnexpectedTypeException($constraint, OnlyAdministratorCanEditCategories::class);
        }

        try {
            $cartographer = $this->cartographers->get(new Username($command->administrator()));

            if (!$cartographer->isAdmin()) {
                $this->context->buildViolation('onlyAdministratorCanDoThing')
                    ->addViolation();
            }
        } catch (UnknownCartographer) {
            $this->context->buildViolation('onlyAdministratorCanDoThing')
                ->addViolation();
        }
    }
}
