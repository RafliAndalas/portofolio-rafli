#!/usr/bin/env bash
set -euo pipefail

cd /var/www/html

PORT="${PORT:-8080}"

# Update Apache listening port to match cloud platform $PORT (Railway, Render, Koyeb, etc.)
sed -ri "s/Listen [0-9]+/Listen ${PORT}/g" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:[0-9]+>/<VirtualHost *:${PORT}>/g" /etc/apache2/sites-available/000-default.conf

# Ensure writable directories and public storage symlink exist
mkdir -p storage/app/public storage/framework/cache/data storage/framework/sessions storage/framework/views storage/logs bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
rm -rf public/storage
php artisan storage:link || true

# Optional: write managed MySQL CA certificate if provided via env
if [ -n "${MYSQL_ATTR_SSL_CA_PEM:-}" ]; then
    printf '%s\n' "${MYSQL_ATTR_SSL_CA_PEM}" > /tmp/mysql-ca.pem
    export MYSQL_ATTR_SSL_CA=/tmp/mysql-ca.pem
fi

# Clear stale caches before running migrations
php artisan config:clear || true

# Run migrations safely (never migrate:fresh!) with brief retry for cold DB startup
if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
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
fi

# Seed initial portfolio data & admin account ONLY if database users table is empty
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

# Cache configuration and routes for production performance
php artisan config:cache
php artisan route:cache

exec apache2-foreground
