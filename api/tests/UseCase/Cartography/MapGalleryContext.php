<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use Doctrine\DBAL\Connection;
use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Imagine\Cache\CacheManager;
use MyMaps\Domain\Cartography\Command\UseCase\Map\AddAssetToMarkerGallery;
use MyMaps\Domain\Cartography\Command\UseCase\Map\AddMarkerToMap;
use MyMaps\Domain\Cartography\Command\UseCase\Map\CreateMap;
use MyMaps\Domain\Cartography\Command\UseCase\Map\AddAssetToMapGallery;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\Comparison;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\MessageValidationContext;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\File\UploadedFile;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class MapGalleryContext implements Context
{
    use Comparison;

    private array $createdMapIds;
    private array $addedMarkerIds;
    private string $assetContent;

    public function __construct(
        private CommandBus $commandBus,
        private HttpClient $httpClient,
        private FilesystemInterface $mapGalleryFilesystem,
        private CacheManager $assetCacheManager,
        private Connection $dbConnection,
        private MessageValidationContext $validator,
    ) {
    }

    /**
     * @Given a map :mapName created by :cartographer without any assets
     * @Given a map :mapName created by :cartographer with a marker :markerName without any assets
     * @Given a map :mapName created by :cartographer with a/the medium/assets :assets
     */
    public function aMapWithoutAnyAssets($mapName, $cartographer, $markerName = null, $assets = null)
    {
        $this->createdMapIds[$mapName] = Uuid::uuid4()->toString();

        $this->commandBus->handle(
            new CreateMap(
                $mapName,
                'Map description',
                [],
                false,
                'city',
                $cartographer,
                $this->createdMapIds[$mapName],
            )
        );

        if (null !== $markerName) {
            $this->addedMarkerIds[$markerName] = '20f15f56-c401-48bf-a364-5c7e87a3039d';

            $this->commandBus->handle(
                new AddMarkerToMap(
                    $this->createdMapIds[$mapName],
                    $this->addedMarkerIds[$markerName],
                    34.42523532,
                    54.45234523,
                    $markerName,
                    'address',
                    'description',
                    'http://url.com',
                    ['bar'],
                    'poi.123456876',
                    $cartographer,
                    true
                )
            );
        }

        if (null !== $assets) {
            foreach ($assets as $medium) {
                $this->commandBus->handle(new AddAssetToMapGallery(
                    Uuid::uuid4()->toString(),
                    $this->createdMapIds[$mapName],
                    $cartographer,
                    $medium,
                    \file_get_contents(__DIR__."/Fixtures/photo.jpeg"),
                    [
                        'COMPUTED' => [
                            'Width' => 200,
                            'Height' => 200,
                        ],
                        'DateTimeOriginal' => '13-12-2020'
                    ],
                ));
            }
        }
    }

    /**
     * @When :cartographer adds an asset to the map :mapName
     */
    public function pepitoAddsAPhotoToTheMap($cartographer, $mapName)
    {
        $this->httpClient->login($cartographer)->post(
            route: 'add_asset_to_map_gallery',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName]
            ],
            files: [
                new UploadedFile(__DIR__.'/Fixtures/photo.jpeg', 'photo.jpeg'),
            ]
        );
    }

    /**
     * @Then the gallery of :mapName has a new asset
     */
    public function theGalleryOfTheMapHasANewPhoto($mapName)
    {
        $path = "maps/{$this->createdMapIds[$mapName]}/photo.jpeg";
        Assert::true(
            $this->mapGalleryFilesystem->has($path),
            'The assets is not stored in the file storage'
        );
        Assert::true(
            $this->assetCacheManager->isStored($path, 'thumbnail'),
            'The thumbnail is not cached'
        );
        Assert::true(
            $this->assetCacheManager->isStored($path, 'preview'),
            'The preview is not cached'
        );

        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);
        $this->assertSameJsonResponse(
            $this->httpClient->getHttpResponse()->getContent(),
            <<<JSON
            {
                "name": "$mapName",
                "assets": [
                    {
                        "assetId": "@uuid@",
                        "thumbnail": "http://localhost/api/maps/{$this->createdMapIds[$mapName]}/gallery/thumbnail/photo.jpeg",
                        "preview": "http://localhost/api/maps/{$this->createdMapIds[$mapName]}/gallery/preview/photo.jpeg",
                        "width": 100,
                        "height": 56
                    }
                ]
            }
            JSON
        );
    }
    /**
     * @Then the marker :markerName on :mapName has a new asset
     */
    public function theMarkerGalleryOfTheMapHasANewPhoto($mapName, $markerName)
    {
        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);

        $path = "maps/{$this->createdMapIds[$mapName]}/photo.jpeg";
        Assert::true(
            $this->mapGalleryFilesystem->has($path),
            'The assets is not stored in the file storage'
        );
        Assert::true(
            $this->assetCacheManager->isStored($path, 'thumbnail'),
            'The thumbnail is not cached'
        );
        Assert::true(
            $this->assetCacheManager->isStored($path, 'preview'),
            'The preview is not cached'
        );

        $this->assertSameJsonResponse(
            $this->httpClient->getHttpResponse()->getContent(),
            <<<JSON
            {
                "mapId":"{$this->createdMapIds[$mapName]}",
                "name":"$mapName",
                "description":"Map description",
                "cartographersAllowedToEditMap": [],
                "accessibleThroughLink":false,
                "owner":"Pepito",
                "tag":"city",
                "markerCategories": ["bar"],
                "markers":[
                    {
                        "markerId":"@uuid@",
                        "mapboxId":"poi.123456876",
                        "latitude":34.42523532,
                        "longitude":54.45234523,
                        "name":"$markerName",
                        "address":"address",
                        "description":"description",
                        "link":"http:\/\/url.com",
                        "categories":["bar"],
                        "hideOnMapAccessibleThroughLink": true,
                        "addedAt": "@datetime@",
                        "markerGallery": [
                            {
                                "assetId":"@uuid@",
                                "preview":"http:\/\/localhost\/api\/maps\/{$this->createdMapIds[$mapName]}\/gallery\/preview\/photo.jpeg",
                                "thumbnail":"http:\/\/localhost\/api\/maps\/{$this->createdMapIds[$mapName]}\/gallery\/thumbnail\/photo.jpeg",
                                "width":100,
                                "height":56
                            }
                        ]
                    }
                ]
            }
            JSON
        );
    }

    /**
     * @Then :cartographer gets the error because he/she is not a premium cartographer
     * @Then :cartographer gets the error because he/she is not an administrator
     */
    public function pepitoGetsTheErrorBecauseHeIsNotAPremiumCartographer()
    {
        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_FORBIDDEN);
    }

    /**
     * @When :cartographer adds an asset to the marker :markerName on :mapName
     */
    public function pepitoAddsAnAssetToTheMarker($cartographer, $markerName, $mapName)
    {
        $this->httpClient->login($cartographer)->post(
            route: 'add_asset_to_marker_gallery',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName],
                'markerId' => $this->addedMarkerIds[$markerName],
            ],
            files: [
                new UploadedFile(__DIR__.'/Fixtures/photo.jpeg', 'photo.jpeg'),
            ]
        );
    }

    /**
     * @When :cartographer opens :photo from the gallery of :mapName
     */
    public function pepitoOpensAFromTheGallery($cartographer, $photo, $mapName)
    {
        ob_start();
        $this->httpClient->login($cartographer, ['ROLE_PREMIUM_USER'])->get(
            route: 'open_asset',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName],
                'filter' => 'thumbnail',
                'filename' => "$photo",
            ],
        );    

        $this->assetContent = ob_get_contents();

        ob_end_clean();
    }

    /**
     * @Then :photo is opened
     */
    public function pepitoHasThe($photo)
    {
        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);
        Assert::eq($this->httpClient->getHttpResponse()->headers->get('Content-Transfer-Encoding'), 'binary');
        Assert::eq($this->httpClient->getHttpResponse()->headers->get('Content-Type'), 'image/jpeg');
        Assert::notEmpty($this->assetContent);
    }

    /**
     * @When :cartographer opens the gallery of :mapName
     */
    public function pepitoOpensGallery($cartographer, $mapName)
    {
        $this->httpClient->login($cartographer, ['ROLE_PREMIUM_USER'])->get(
            route: 'open_map_gallery',
            routeParameters: [
                'mapId' => $this->createdMapIds[$mapName],
            ],
        );    
    }

    /**
     * @Then the gallery of :mapName has the assets :assets
     */
    public function theMapGalleryHasTheAssets($mapName, $assets)
    {     
        $assetsRegexPart = implode('|', $assets);
        $assetCount = \count($assets);

        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);
        $this->assertSameJsonResponse(
            $this->httpClient->getHttpResponse()->getContent(),
            <<<JSON
            {
                "name": "$mapName",
                "assets": "@array@.count($assetCount).repeat({
                    \"assetId\": \"@uuid@\",
                    \"thumbnail\": \"@string@.matchRegex('#^http://localhost/api/maps/{$this->createdMapIds[$mapName]}/gallery/thumbnail/({$assetsRegexPart})$#')\",
                    \"preview\": \"@string@.matchRegex('#^http://localhost/api/maps/{$this->createdMapIds[$mapName]}/gallery/preview/({$assetsRegexPart})$#')\",
                    \"width\":200,
                    \"height\":200
                })"
            }
            JSON
        );

        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);
    }

    /**
     * @Then the gallery of :mapName is empty
     */
    public function theGalleryOfIsEmpty($mapName)
    {
        $this->assertSameJsonResponse(
            $this->httpClient->getHttpResponse()->getContent(),
            <<<JSON
            {
                "name": "@string@",
                "assets": []
            }
            JSON
        );

        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);
    }

    /**
     * @Then Pepito cannot open the assets
     */
    public function pepitoCannotOpenTheAssets()
    {
        Assert::isEmpty($this->httpClient->getHttpResponse()->getContent());
        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_NOT_FOUND);
    }

    /**
     * @Transform :assets
     */
    public function castAssetsListToArray(string $listOfAssetss)
    {
        if ('' === $listOfAssetss) {
            return [];
        }

        return \array_map('trim', \explode(',', $listOfAssetss));
    }

    /**
     * @When :cartographer tries to adds an asset to the map :mapName
     */
    public function arnaudTriesToAddsAnAssetToTheMap($cartographer, $mapName)
    {
        $this->validator->validateMessage(new AddAssetToMapGallery(
            Uuid::uuid4()->toString(),
            $this->createdMapIds[$mapName],
            $cartographer,
            '',
            '',
            []
        ));
    }

    /**
     * @When :cartographer tries to add an asset to the marker :markerName on :mapName
     */
    public function arnaudTriesToAddAnAssetToTheMarkerOn($cartographer, $markerName, $mapName)
    {
        $this->validator->validateMessage(new AddAssetToMarkerGallery(
            Uuid::uuid4()->toString(),
            $this->addedMarkerIds[$markerName],
            $this->createdMapIds[$mapName],
            $cartographer,
            '',
            '',
            []
        ));
    }
}
