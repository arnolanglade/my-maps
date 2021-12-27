<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Cartographer\Cartographers;
use MyMaps\Domain\Cartography\Command\Cartographer\Username;
use MyMaps\Domain\Cartography\Command\MarkerCategory\UseCase\ChangeIcon\ChangeCategoryIcon;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategories;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategory;
use MyMaps\Domain\Cartography\Command\MarkerCategory\MarkerCategoryCode;
use MyMaps\Domain\Cartography\Command\MarkerCategory\Icon;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\AssertReadModelSet;
use MyMaps\Tests\UseCase\MessageValidationContext;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class CategoryManagementContext implements Context
{
    use AssertReadModelSet;

    private Response $response;

    public function __construct(
        private MarkerCategories $categories,
        private MessageValidationContext $validator,
        private HttpClient $httpClient,
        private Cartographers $cartographers,
    ) {
    }

    /**
     * @Given the following categories :categories
     * @Given the following categories :categories without any icon
     * @Given the following category :categories
     * @Given the following category :categories without any icon
     */
    public function theFollowingCategories($categories)
    {
        $categories = \array_map(
            fn (string $categoryCode) => MarkerCategory::fromCode($categoryCode),
            $categories
        );

        $this->categories->add(...$categories);
    }

    /**
     * @Given the following categories :categories with an icon
     * @Given the following category :categories with an icon
     */
    public function theFollowingCategoriesWithIcon($categories)
    {
        $categories = \array_map(
            fn (string $categoryCode) => new MarkerCategory(
                new MarkerCategoryCode($categoryCode),
                new Icon($categoryCode),
            ),
            $categories
        );

        $this->categories->add(...$categories);
    }

    /**
     * @When :administrator changes the icon of :categoryCode to :icon
     */
    public function arnChangeTheIconOfTo($administrator, $categoryCode, $icon)
    {
        $this->httpClient->login($administrator, ['ROLE_ADMIN'])->post(
            route: 'change_icon_category',
            body: ['categoryCode' => $categoryCode, 'icon' => $icon]
        );
    }

    /**
     * @Then the icon of :categoryCode is :icon
     */
    public function theIconOfIs($categoryCode, $icon)
    {
        $category = $this->categories->get(new MarkerCategoryCode($categoryCode));

        if (!$category->hasSameState(new MarkerCategory(new MarkerCategoryCode($categoryCode), new Icon($icon)))) {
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
     * @When :username asks for all categories
     */
    public function petitoAsksForAllCategories($username)
    {
        $this->response = $this->httpClient->login($username)->get(
            route: 'ask_for_all_categories',
        );
    }
    /**
     * @When :username get all marker category data grid rows
     */
    public function arn0GetAllCategories($username)
    {
        $cartographer = $this->cartographers->get(new Username($username));
        $roles = $cartographer->isAdmin() ? ['ROLE_ADMIN'] : ['ROLE_USER'];
        $this->response = $this->httpClient->login($username, $roles)->get(
            route: 'get_all_marker_category_data_grid_rows',
        );
    }

    /**
     * @Then :username gets the categories :categories
     */
    public function petitoGetsTheCategories($categories)
    {
        $this->assertResponseContainsElement(
            'code',
            \json_decode($this->response->getContent(), true),
            $categories
        );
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

    /**
     * @Then Pepito does not get any marker categories
     */
    public function pepitoDoesNotGetAnyMarkerCategories()
    {
        Assert::eq(
            $this->response->getStatusCode(),
            Response::HTTP_FORBIDDEN
        );
    }
}
