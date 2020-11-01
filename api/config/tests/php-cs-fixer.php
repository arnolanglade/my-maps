<?php
$currentDirectory = __DIR__;
$rootDirectory = "{$currentDirectory}/../..";

$finder = PhpCsFixer\Finder::create()
    ->in("{$rootDirectory}/src")
;

return PhpCsFixer\Config::create()
    ->setRules([
        '@Symfony' => true,
    ])
    ->setCacheFile("{$rootDirectory}/var/php_cs.cache")
    ->setFinder($finder)
;
