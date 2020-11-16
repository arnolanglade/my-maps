<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Identity\Account\UserInterface\Web;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

final class ChangePassword
{
    public function __invoke(Request $request): Response
    {
        return new Response(null, Response::HTTP_NO_CONTENT);
    }
}
