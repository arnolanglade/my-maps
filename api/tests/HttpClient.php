<?php

declare(strict_types=1);

namespace MyMaps\Tests;

use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Component\BrowserKit\Cookie;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\RouterInterface;
use Symfony\Component\Security\Core\Authentication\Token\UsernamePasswordToken;

final class HttpClient
{
    private ?string $username = null;
    private ?string $password = null;

    public function __construct(
        private RouterInterface $router,
        private KernelBrowser $kernelBrowser
    ) {
    }

    public function setCredential(string $username, string $password)
    {
        $this->username = $username;
        $this->password = $password;
    }

    /**
     * @throws \Exception
     */
    public function get(string $route, array $routeParameters = []): Response
    {
        return $this->request('GET', $route, $routeParameters);
    }

    /**
     * @throws \Exception
     */
    public function post(string $route, array $routeParameters = [], array $body = [], array $files = []): Response
    {
        return $this->request('POST', $route, $routeParameters, $body, $files);
    }

    /**
     * @throws \Exception
     */
    public function delete(string $route, array $routeParameters = [], array $body = []): Response
    {
        return $this->request('DELETE', $route, $routeParameters, $body);
    }

    public function login(string $username, array $roles = ['ROLE_USER']): self
    {
        $session = $this->kernelBrowser->getContainer()->get('session');

        $firewallName = 'main';
        $firewallContext = 'main';

        $token = new UsernamePasswordToken($username, null, $firewallName, $roles);
        $session->set('_security_'.$firewallContext, serialize($token));
        $session->save();

        $cookie = new Cookie($session->getName(), $session->getId());
        $this->kernelBrowser->getCookieJar()->set($cookie);

        return $this;
    }

    public function getHttpResponse(): Response
    {
        return $this->kernelBrowser->getResponse();
    }

    /**
     * @throws \Exception
     */
    private function request(
        string $method, 
        string $route,
        array $routeParameters = [],
        array $data = [], 
        array $files = []
    ): Response {
        $server = ['CONTENT_TYPE' => 'application/json'];
        if (null !== $this->username && null !== $this->password) {
            $server = $server + [
                    'PHP_AUTH_USER' => $this->username,
                    'PHP_AUTH_PW' => $this->password,
                ];
        }

        $uri = $this->router->generate($route, $routeParameters);
        $this->kernelBrowser->disableReboot();
        $this->kernelBrowser->request($method, $uri, [], $files, $server, json_encode($data));

        return $this->kernelBrowser->getResponse();
    }
}
