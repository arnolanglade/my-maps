<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Fixture\Command;

use MyMaps\Infrastructure\Application\Database\Database;
use MyMaps\Infrastructure\Application\Exception\InvalidFormException;
use MyMaps\Infrastructure\Application\Fixture\Fixtures;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Output\OutputInterface;

final class LoadFixtures extends Command
{
    protected static $defaultName = 'fixtures:load';
    private Fixtures $dataFixtures;

    public function __construct(Fixtures $dataFixtures)
    {
        $this->dataFixtures = $dataFixtures;

        parent::__construct();
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        $returnedCode = Command::SUCCESS;

        $output->writeln('<info>Database and search engine purged!</info>');

        try {
            $this->dataFixtures->load();
            $output->writeln('<info>Data set is loaded!</info>');
        } catch (InvalidFormException $e) {
            $output->writeln("<error>A command is not valid: {$e->getMessage()}</error>");
            $output->writeln('Validation errors:');
            $output->writeln("{$e}");
            $returnedCode = Command::FAILURE;
        } catch (\Throwable $e) {
            $output->writeln("<error>Something appends wrong: {$e->getMessage()}</error>");
            $output->writeln("<error>{(string)$e}</error>");
            $returnedCode = Command::FAILURE;
        } finally {
            return $returnedCode;
        }
    }
}
