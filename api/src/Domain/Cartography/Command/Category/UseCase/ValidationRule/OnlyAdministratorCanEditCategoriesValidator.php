<?php

declare(strict_types=1);

namespace MyMaps\Domain\Cartography\Command\Category\UseCase\ValidationRule;

use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\UnknownCartographer;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\Category\UseCase\ChangeIcon\ChangeCategoryIcon;
use Symfony\Component\Validator\Constraint;
use Symfony\Component\Validator\ConstraintValidator;
use Symfony\Component\Validator\Exception\UnexpectedTypeException;

final class OnlyAdministratorCanEditCategoriesValidator extends ConstraintValidator
{
    private Cartographers $cartographers;

    public function __construct(Cartographers $cartographers)
    {
        $this->cartographers = $cartographers;
    }

    /**
     * {@inheritdoc}
     *
     * @param ChangeCategoryIcon $command
     */
    public function validate($command, Constraint $constraint): void
    {
        if (!$constraint instanceof OnlyAdministratorCanEditCategories) {
            throw new UnexpectedTypeException($constraint, OnlyAdministratorCanEditCategories::class);
        }

        try {
            $cartographer = $this->cartographers->get(new Username($command->administrator()));

            if (!$cartographer->isAdmin()) {
                $this->context->buildViolation('category.onlyAdministratorCanEditCategories')
                    ->addViolation();
            }
        } catch (UnknownCartographer $e) {
            $this->context->buildViolation('category.onlyAdministratorCanEditCategories')
                ->addViolation();
        }
    }
}
