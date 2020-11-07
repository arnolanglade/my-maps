<?php

declare(strict_types=1);

namespace MyMaps\Tests\Integration\Application\Exception;

use MyMaps\Libraries\MessageBus\MessageBus;
use MyMaps\Tests\Comparison;
use MyMaps\Tests\Integration\Application\Exception\Message\InvalidCommand;
use MyMaps\Tests\HttpClient;
use Behat\Behat\Context\Context;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

final class SerializeErrorContext implements Context
{
    use Comparison;

    private HttpClient $httpClient;
    private MessageBus $commandBus;
    private Response $response;

    public function __construct(
        HttpClient $httpClient,
        MessageBus $commandBus
    ) {
        $this->httpClient = $httpClient;
        $this->commandBus = $commandBus;
    }

    /**
     * @When a bab http exception is thrown
     */
    public function aBabHttpExceptionIsThrown()
    {
        $this->response = $this->httpClient->post(
            'test_validation_errors_serialization',
            [
                'tenantId' => 'tenant1',
                'catalogCode' => 'shared-catalog-1',
            ],
            []
        );
    }

    /**
     * @Then the application serialize validation errors
     */
    public function theApplicationSerializeValidationErrors()
    {
        Assert::eq($this->response->getStatusCode(), 400);
        $body = json_decode($this->response->getContent(), true);
        $this->assertSameArrays(
            $body['errors'],
            [
                'name' => 'This value should not be blank.',
                'price' => 'This value should not be blank.',
            ]
        );
    }

    public function __invoke(): Response
    {
        $this->commandBus->handle(new InvalidCommand());

        return new Response();
    }
}
