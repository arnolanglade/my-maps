<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use MyMaps\Domain\Cartography\Command\Map\UseCase\Creation\CreateMap;
use MyMaps\Domain\Cartography\Command\MapGallery\MapGallery;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\HttpClient;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class MediaGalleryContext implements Context
{
    private array $createdMapIds;
    private Response $httpResponse;

    public function __construct(
        private CommandBus $commandBus,
        private HttpClient $httpClient,
        private MapGallery $mapGallery,
    ) {
    }

    /**
     * @Given a map :mapName created by :username without any media
     */
    public function aMapWithoutAnyMedia($mapName, $username)
    {
        $this->createdMapIds[$mapName] = Uuid::uuid4()->toString();

        $this->commandBus->handle(
            new CreateMap(
                $mapName,
                'Map description',
                [],
                false,
                $username,
                $this->createdMapIds[$mapName]
            )
        );
    }

    /**
     * @When :username adds a photo to the map :mapName
     */
    public function pepitoAddsAPhotoToTheMap($username, $mapName)
    {
        $this->httpResponse = $this->httpClient->login($username)->post(
            route: 'add_media_to_map_gallery',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName]
            ],
            files: [
                new UploadedFile(__DIR__.'/Fixtures/photo.jpeg', 'my super photo'),
            ]
        );
    }

    /**
     * @Then the gallery of the map :mapName has a new photo
     */
    public function theGalleryOfTheMapHasANewPhoto($mapName)
    {
        Assert::eq($this->httpResponse->getStatusCode(), Response::HTTP_CREATED);
    }
}
