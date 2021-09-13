<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\UserInterface\Web;

use MyMaps\Infrastructure\Application\Controller;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Symfony\Component\Security\Core\User\UserInterface;
use Symfony\Component\Routing\Annotation\Route;

final class WebLogin implements Controller
{
    public function __construct(private TokenStorageInterface $tokenStorage)
    {
    }

    #[Route('/login', name: 'login', format: 'json', methods: ['POST'])]
    public function __invoke(): Response
    {
        if (null === $token = $this->tokenStorage->getToken()) {
            throw new \RuntimeException('Impossible to get the token from the token storage');
        }

        $user = $token->getUser();
        if (!$user instanceof UserInterface) {
            throw new \RuntimeException('The user is not authenticated');
        }

        return new Response();
    }
}
