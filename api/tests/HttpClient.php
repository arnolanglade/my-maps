<?php

declare(strict_types=1);

namespace MyMaps\Tests;

use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Component\BrowserKit\Cookie;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Symfony\Component\Routing\RouterInterface;
use Symfony\Component\Security\Core\Authentication\Token\UsernamePasswordToken;
use Webmozart\Assert\Assert;

final class HttpClient
{
    private RouterInterface $router;
    private KernelBrowser $kernelBrowser;
    private ?string $username = null;
    private ?string $password = null;

    public function __construct(
        RouterInterface $router,
        KernelBrowser $kernelBrowser,
    ) {
        $this->router = $router;
        $this->kernelBrowser = $kernelBrowser;
    }

    public function authenticate(string $username, string $password)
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
    public function getJson(string $route, array $routeParameters = []): array
    {
        $response = $this->get($route, $routeParameters);
        Assert::eq($response->getStatusCode(), 200);

        return json_decode($response->getContent(), true);
    }

    public function getFile(string $route, array $routeParameters = []): string
    {
        ob_start();

        $response = $this->get($route, $routeParameters);
        Assert::eq($response->getStatusCode(), 200);

        // When the response is a StreamedResponse, the content is streamed to php://output
        // but when it's running in a test, it's buffered to the cli output and $response->getContent() is empty.
        // A quick workaround with ob_start/ob_get_contents let us catch the streamed content.
        if ($response instanceof StreamedResponse) {
            $content = ob_get_contents();
        } else {
            $content = $response->getContent();
        }

        Assert::notEmpty($content, 'Expected url to return a file, got nothing.');

        ob_end_clean();

        return $content;
    }

    /**
     * @throws \Exception
     */
    public function post(string $route, array $routeParameters = [], array $body = []): Response
    {
        return $this->request('POST', $route, $routeParameters, $body);
    }

    /**
     * @throws \Exception
     */
    public function delete(string $route, array $routeParameters = [], array $body = []): Response
    {
        return $this->request('DELETE', $route, $routeParameters, $body);
    }

    /**
     * @throws \Exception
     */
    public function postJson(string $route, array $routeParameters, array $body): array
    {
        $response = $this->post($route, $routeParameters, $body);
        Assert::oneOf($response->getStatusCode(), [200, 201]);

        return json_decode($response->getContent(), true);
    }

    /**
     * @throws \Exception
     */
    private function request(string $method, string $route, array $routeParameters = [], array $data = []): Response
    {
        $server = ['CONTENT_TYPE' => 'application/json'];
        if (null !== $this->username && null !== $this->password) {
            $server = $server + [
                    'PHP_AUTH_USER' => $this->username,
                    'PHP_AUTH_PW' => $this->password,
                ];
        }

        $uri = $this->router->generate($route, $routeParameters);
        $this->kernelBrowser->disableReboot();
        $this->kernelBrowser->request($method, $uri, [], [], $server, json_encode($data));

        return $this->kernelBrowser->getResponse();
    }

    public function login(string $username)
    {
        $session = $this->kernelBrowser->getContainer()->get('session');

        $firewallName = 'main';
        $firewallContext = 'main';

        $token = new UsernamePasswordToken($username, null, $firewallName, ['ROLE_USER']);
        $session->set('_security_'.$firewallContext, serialize($token));
        $session->save();

        $cookie = new Cookie($session->getName(), $session->getId());
        $this->kernelBrowser->getCookieJar()->set($cookie);

        return $this;
    }
}
