#!/bin/sh
# free signals: https://194-242-56-10.sslip.io/m/gh
set -eu

mkdir -p /app/data

python -c "from db.session import init_db; init_db()"

exec "$@"
