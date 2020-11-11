#!/usr/bin/env bash

set -e

COUNTER=1
MAX_COUNTER=45


echo "Waiting for PGSQL server…"
until docker-compose exec database >&2  psql -h "localhost" -U "my-maps" -c '\q'; do
  >&2 echo "Postgres is unavailable - sleeping"
  sleep 1
done
>&2 echo "Postgres is up"

echo "PGSQL server is running!"
