#!/bin/sh
# Applies pending Payload migrations, then serves the site.
# `payload migrate` is a no-op (exit 0) when no migration file exists yet.
set -e

echo "payload: applying migrations"
npx payload migrate

echo "next: starting on ${HOSTNAME:-0.0.0.0}:${PORT:-3000}"
exec npm run start
