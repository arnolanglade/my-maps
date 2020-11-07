<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Exception;

use Symfony\Component\ErrorHandler\Exception\FlattenException;
use Symfony\Component\Serializer\Normalizer\NormalizerInterface;

final class NormalizeAnException implements NormalizerInterface
{
    private NormalizerInterface $problemNormalizer;

    public function __construct(NormalizerInterface $problemNormalizer)
    {
        $this->problemNormalizer = $problemNormalizer;
    }

    /**
     * @param FlattenException      $flatException
     * @param array<string, string> $context
     *
     * @return array<string, array<string, string>|string>
     */
    public function normalize($flatException, string $format = null, array $context = []): array
    {
        /** @var array<string, string> $normalizedException */
        $normalizedException = $this->problemNormalizer->normalize($flatException, $format, $context);

        if (400 === $flatException->getStatusCode() && isset($context['exception'])) {
            /** @var \Exception $exception */
            $exception = $context['exception'];

            /* @var InvalidFormException $invalidFormException */
            $invalidFormException = $exception->getPrevious();
            if (null !== $invalidFormException && $invalidFormException instanceof InvalidFormException) {
                $normalizedException['errors'] = $invalidFormException->normalize();
            }
        }

        return $normalizedException;
    }

    /**
     * @param FlattenException $data
     */
    public function supportsNormalization($data, string $format = null): bool
    {
        return $this->problemNormalizer->supportsNormalization($data, $format);
    }
}
