<?php
$currentDirectory = __DIR__;
$rootDirectory = "{$currentDirectory}/../..";

$finder = PhpCsFixer\Finder::create()
    ->in("{$rootDirectory}/src")
;

return (new PhpCsFixer\Config())
    ->setRules([
        '@Symfony' => true,
    ])
    ->setCacheFile("{$rootDirectory}/var/php_cs.cache")
    ->setFinder($finder)
;
