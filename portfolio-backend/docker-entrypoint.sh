#!/usr/bin/env bash
set -euo pipefail

cd /var/www/html

PORT="${PORT:-8080}"

# Update Apache listening port to match cloud platform $PORT (EthioDeploy, Render, Railway, etc.)
sed -ri "s/Listen [0-9]+/Listen ${PORT}/g" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:[0-9]+>/<VirtualHost *:${PORT}>/g" /etc/apache2/sites-available/000-default.conf

# Ensure writable directories and public storage symlink exist
mkdir -p storage/app/public storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
rm -rf public/storage
php artisan storage:link || true

# Map cloud-injected DATABASE_URL to Laravel's DB_URL / DB_CONNECTION if not explicitly set
if [ -z "${DB_URL:-}" ] && [ -n "${DATABASE_URL:-}" ]; then
    export DB_URL="${DATABASE_URL}"
fi
if [ -z "${DB_CONNECTION:-}" ] && [[ "${DB_URL:-}" == mysql://* ]]; then
    export DB_CONNECTION="mysql"
fi

# Optional: write managed MySQL CA certificate if provided via env
if [ -n "${MYSQL_ATTR_SSL_CA_PEM:-}" ]; then
    printf '%s\n' "${MYSQL_ATTR_SSL_CA_PEM}" > /tmp/mysql-ca.pem
    export MYSQL_ATTR_SSL_CA=/tmp/mysql-ca.pem
fi

# Clear stale caches
php artisan config:clear || true

# Detect whether a production database target is configured
HAS_DB="false"
if [ -n "${DB_URL:-}" ] || { [ -n "${DB_HOST:-}" ] && [ "${DB_HOST}" != "127.0.0.1" ] && [ "${DB_HOST}" != "localhost" ]; } || [ "${DB_CONNECTION:-}" = "sqlite" ]; then
    HAS_DB="true"
fi

# Run migrations safely (never migrate:fresh!) once a database is attached
if [ "${RUN_MIGRATIONS:-true}" = "true" ] && [ "${HAS_DB}" = "true" ]; then
    ATTEMPTS=0
    until php artisan migrate --force; do
        ATTEMPTS=$((ATTEMPTS + 1))
        if [ "$ATTEMPTS" -ge 5 ]; then
            echo "Database migration failed after 5 attempts." >&2
            exit 1
        fi
        echo "Waiting for MySQL to be ready (attempt ${ATTEMPTS}/5)..."
        sleep 3
    done

    # Seed initial portfolio data & admin account ONLY if users table is empty
    if [ "${RUN_SEED_IF_EMPTY:-true}" = "true" ]; then
        USER_COUNT=$(php -r "
            require 'vendor/autoload.php';
            \$app = require 'bootstrap/app.php';
            \$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
            try {
                echo App\Models\User::count();
            } catch (Throwable \$e) {
                echo 'error';
            }
        ")
        if [ "$USER_COUNT" = "0" ]; then
            php artisan db:seed --force
        fi
    fi
else
    echo "No external/addon database configured yet; skipping migrations and seeding."
fi

# Cache configuration and routes for production performance
php artisan config:cache
php artisan route:cache

exec apache2-foreground
