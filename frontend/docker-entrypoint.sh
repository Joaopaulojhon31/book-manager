#!/bin/sh
set -e

sed -i "s|__VITE_API_URL__|${VITE_API_URL:-http://localhost:8080}|g" /usr/share/nginx/html/config.js

exec "$@"
