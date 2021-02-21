<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Category\UseCase\ChangeIcon\ChangeCategoryIcon;
use MyMaps\Domain\Cartography\Command\Category\Categories;
use MyMaps\Domain\Cartography\Command\Category\Category;
use MyMaps\Domain\Cartography\Command\Category\CategoryCode;
use MyMaps\Domain\Cartography\Command\Category\Icon;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\UseCase\MessageValidationContext;

class CategoryManagementContext implements Context
{
    private CommandBus $commandBus;
    private Categories $categories;
    private Cartographers $cartographers;
    private MessageValidationContext $validator;

    public function __construct(
        CommandBus $commandBus,
        Categories $categories,
        Cartographers $cartographers,
        MessageValidationContext $validator
    ) {
        $this->commandBus = $commandBus;
        $this->categories = $categories;
        $this->cartographers = $cartographers;
        $this->validator = $validator;
    }

    /**
     * @Given the following categories :categories
     * @Given the following category :categories
     */
    public function theFollowingCategories($categories)
    {
        $categories = \array_map(
            fn (string $categoryCode) => Category::fromCode($categoryCode),
            $categories
        );

        $this->categories->add(...$categories);
    }

    /**
     * @When :administrator changes the icon of :categoryCode to :icon
     */
    public function arnChangeTheIconOfTo($administrator, $categoryCode, $icon)
    {
        $this->commandBus->handle(new ChangeCategoryIcon($categoryCode, $icon, $administrator));
    }

    /**
     * @Then the icon of :categoryCode is :icon
     */
    public function theIconOfIs($categoryCode, $icon)
    {
        $category = $this->categories->get(new CategoryCode($categoryCode));

        if (!$category->hasSameState(new Category(new CategoryCode($categoryCode), new Icon($icon)))) {
            throw new \Exception('The icon has not been changed');
        }
    }

    /**
     * @When :administrator tries to change the icon of :categoryCode to :icon
     */
    public function pepitoTriesToChangeTheIconOfTo($administrator, $categoryCode, $icon)
    {
        $this->validator->validateMessage(new ChangeCategoryIcon($categoryCode, $icon, $administrator));
    }

    /**
     * @Transform :categories
     */
    public function castCartegoriesListToArray(string $listOfCategories)
    {
        if ('' === $listOfCategories) {
            return [];
        }

        return \array_map('trim', \explode(',', $listOfCategories));
    }
}
