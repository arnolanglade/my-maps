<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Database\Command;

use MyMaps\Infrastructure\Application\Database\Database;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Input\InputInterface;
use Symfony\Component\Console\Input\InputOption;
use Symfony\Component\Console\Output\OutputInterface;

final class TruncateTable extends Command
{
    protected static $defaultName = 'database:table:truncate';
    private Database $database;

    public function __construct(Database $database)
    {
        $this->database = $database;

        parent::__construct();
    }

    protected function configure(): void
    {
        $this->addOption('force', null, InputOption::VALUE_NONE);
    }

    protected function execute(InputInterface $input, OutputInterface $output): int
    {
        if (!$input->getOption('force')) {
            $output->writeln('<error>ATTENTION:</error> This operation should not be executed in a production environment.');
            $output->writeln('');
            $output->writeln('<info>Would you truncate database tables ?</info>');
            $output->writeln('Please run the operation with --force to execute');
            $output->writeln('<error>All data will be lost!</error>');

            return 2;
        }

        try {
            $this->database->truncateAllTables();
            $output->writeln('Tables truncated');
        } catch (\LogicException $e) {
            $output->writeln("Error occurred while truncated tables {$e->getMessage()}");

            return Command::FAILURE;
        }

        return Command::SUCCESS;
    }
}
