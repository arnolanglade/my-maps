<?php

declare(strict_types=1);

namespace MyMaps\Infrastructure\Application\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20220607171641 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add messenger queue table';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE SEQUENCE messenger_messages_id_seq INCREMENT 1 MINVALUE 1 MAXVALUE 9223372036854775807 CACHE 1;');
        $this->addSql(<<<SQL
            CREATE TABLE "messenger_messages" (
                "id" bigint DEFAULT nextval('messenger_messages_id_seq') NOT NULL,
                "body" text NOT NULL,
                "headers" text NOT NULL,
                "queue_name" character varying(190) NOT NULL,
                "created_at" timestamp(0) NOT NULL,
                "available_at" timestamp(0) NOT NULL,
                "delivered_at" timestamp(0),
                CONSTRAINT "messenger_messages_pkey" PRIMARY KEY ("id")
            ) WITH (oids = false);
        SQL);
        $this->addSql('CREATE INDEX "idx_75ea56e016ba31db" ON "messenger_messages" USING btree ("delivered_at");');
        $this->addSql('CREATE INDEX "idx_75ea56e0e3bd61ce" ON "messenger_messages" USING btree ("available_at");');
        $this->addSql('CREATE INDEX "idx_75ea56e0fb7336f0" ON "messenger_messages" USING btree ("queue_name");');
        $this->addSql(<<<'SQL'
            CREATE OR REPLACE FUNCTION notify_messenger_messages() RETURNS TRIGGER AS $$
                BEGIN
                    PERFORM pg_notify('messenger_messages', NEW.queue_name::text);
                    RETURN NEW;
                END;
            $$ LANGUAGE plpgsql;
        SQL);
        $this->addSql('CREATE TRIGGER "notify_trigger" AFTER INSERT OR UPDATE ON "messenger_messages" FOR EACH ROW EXECUTE PROCEDURE notify_messenger_messages();');
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException();
    }
}
