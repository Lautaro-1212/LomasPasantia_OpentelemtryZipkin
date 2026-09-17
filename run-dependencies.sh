#!/bin/sh

while true; do
    DATE=$(date -u +%Y-%m-%d)

    echo "Procesando dependencias de $DATE..."

    start-zipkin-dependencies "$DATE"

    echo "Esperando 5 segundos..."
    sleep 5
done