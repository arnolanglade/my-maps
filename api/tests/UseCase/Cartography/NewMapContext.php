<?php

declare(strict_types=1);

namespace MyMaps\Tests\UseCase\Cartography;

use Behat\Behat\Tester\Exception\PendingException;
use Behat\Behat\Context\Context;
use League\Flysystem\FilesystemInterface;
use Liip\ImagineBundle\Imagine\Cache\CacheManager;
use MyMaps\Domain\Cartography\Command\UseCase\Map\AddMarkerToMap;
use MyMaps\Domain\Cartography\Command\UseCase\Map\AssociateAssetToGallery;
use MyMaps\Domain\Cartography\Command\UseCase\Map\CreateMap;
use MyMaps\Domain\Cartography\Command\UseCase\Map\AddAssetToMapGallery;
use MyMaps\Libraries\MessageBus\Command\CommandBus;
use MyMaps\Tests\Comparison;
use MyMaps\Tests\HttpClient;
use MyMaps\Tests\UseCase\MessageValidationContext;
use Ramsey\Uuid\Uuid;
use Symfony\Component\HttpFoundation\Response;
use Webmozart\Assert\Assert;

class NewMapContext implements Context
{
    use Comparison;

    private array $mapIds;
    private array $markerIds;
    private array $assetIds;
    private array $mapOwners;

    public function __construct(
        private CommandBus $commandBus,
        private HttpClient $httpClient,
        private FilesystemInterface $mapGalleryFilesystem,
        private CacheManager $assetCacheManager,
        private MessageValidationContext $validator,
    ) {
    }

    /**
     * @Given a map :mapName created by :cartographer
     */
    public function aMapCreatedBy($mapName, $cartographer)
    {
        $this->mapOwners[$mapName] = $cartographer;
        $this->mapIds[$mapName] = Uuid::uuid4()->toString();

        $this->commandBus->handle(
            new CreateMap(
                $mapName,
                'description',
                [],
                false,
                'city',
                $this->mapOwners[$mapName],
                $this->mapIds[$mapName],
            )
        );
    }

    /**
     * @Given the map :mapName has a gallery with the following assets :mapGallery
     */
    public function theMapHasAGalleryWithTheFollowingAssets($mapName, $mapGallery)
    {
        foreach ($mapGallery as $filename) {
            $this->assetIds[$filename] = Uuid::uuid4()->toString();

            $this->commandBus->handle(new AddAssetToMapGallery(
                $this->assetIds[$filename],
                $this->mapIds[$mapName],
                $this->mapOwners[$mapName],
                $filename,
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

    /**
     * @Given the map :mapName a marker :markerName
     */
    public function theMapAMaker($mapName, $markerName)
    {
        $this->markerIds[$markerName] = Uuid::uuid4()->toString();

        $this->commandBus->handle(
            new AddMarkerToMap(
                $this->mapIds[$mapName],
                $this->markerIds[$markerName],
                34.42523532,
                54.45234523,
                $markerName,
                'marker address',
                'marker description',
                'http://url.com',
                ['bar'],
                'poi.123456876',
                $this->mapOwners[$mapName],
                true
            )
        );
    }

    /**
     * @Given the marker :markerName on :mapName has a gallery with the following assets :markerGallery
     */
    public function theMarkerHasAGalleryWithTheFollowingAssets($markerName, $mapName, $markerGallery)
    {
        $this->commandBus->handle(new AssociateAssetToGallery(
            $this->mapIds[$mapName],
            $this->markerIds[$markerName],
            $this->turnFilenamesIntoAssetIds($markerGallery),
            $this->mapOwners[$mapName],
        ));
    }

    /**
     * @When :cartographer opens the gallery of :mapName for the marker :markerName
     */
    public function opensTheGalleryOfForTheMarker($cartographer, $mapName, $markerName)
    {
        $this->httpClient->login($cartographer)->get(
            route: 'open_map_gallery_to_associate_asset_to_marker',
            routeParameters: [
                'mapId' => $this->mapIds[$mapName],
                'markerId' => $this->markerIds[$markerName]
            ],
        );
    }

    /**
     * @Then the map gallery of :mapName has the assets :mapGallery
     */
    public function theMapGalleryHasTheAssetsWithTheSelectedAssets($mapName, $mapGallery)
    {
        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);

        $assetsRegexPart = implode('|', $mapGallery);
        $assetCount = \count($mapGallery);
        $this->assertSameJsonResponse(
            $this->httpClient->getHttpResponse()->getContent(),
            <<<JSON
            {
                "markerGallery": "@*@",
                "mapGallery": "@array@.count($assetCount).repeat({
                    \"assetId\": \"@uuid@\",
                    \"thumbnail\": \"@string@.matchRegex('#^http://localhost/api/maps/{$this->mapIds[$mapName]}/gallery/thumbnail/({$assetsRegexPart})$#')\",
                    \"preview\": \"@string@.matchRegex('#^http://localhost/api/maps/{$this->mapIds[$mapName]}/gallery/preview/({$assetsRegexPart})$#')\",
                    \"width\":200,
                    \"height\":200
                })"
            }
            JSON
        );
    }

    /**
     * @Then the marker gallery of :markerName has the assets :markerGallery
     */
    public function theMarkerGalleryOfHasTheAssets($markerName, $markerGallery)
    {
        Assert::eq($this->httpClient->getHttpResponse()->getStatusCode(), Response::HTTP_OK);

        $jsonMarkerGallery = \json_encode($this->turnFilenamesIntoAssetIds($markerGallery));
        $this->assertSameJsonResponse(
            $this->httpClient->getHttpResponse()->getContent(),
            <<<JSON
            {
                "markerGallery": $jsonMarkerGallery,
                "mapGallery": "@*@"
            }
            JSON
        );
    }

    /**
     * @Transform :markerGallery
     */
    public function castMarkerGallery(string $markerGallery)
    {
        return $this->turnStringListIntoArray($markerGallery);
    }

    /**
     * @Transform :mapGallery
     */
    public function castMapGallery(string $mapGallery)
    {
        return $this->turnStringListIntoArray($mapGallery);
    }

    private function turnStringListIntoArray(string $mapGallery): array
    {
        if ('' === $mapGallery) {
            return [];
        }

        return \array_map('trim', \explode(',', $mapGallery));
    }

    private function turnFilenamesIntoAssetIds($markerGallery): array
    {
        return \array_map(fn($assetFilename) => $this->assetIds[$assetFilename], $markerGallery);
    }
}
