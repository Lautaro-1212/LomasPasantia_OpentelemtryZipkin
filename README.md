# Requisitos minimos
1) Node v20.20.2

2) NPM 10.8.2

3) Docker v28.2.2

# Como ejecutar:
1) git clone https://github.com/Lautaro-1212/LomasPasantia_OpentelemtryZipkin.git

2) cd LomasPasantia_OpentelemtryZipkin

3) npm install

4) npm run dev

# Como probar
1) Despues de haber hecho "npm run dev"

2) En otra terminal poner estos 3 comandos:

curl -X POST http://localhost:3001/serviceA1     

curl -X POST http://localhost:3001/serviceA2

curl -X POST http://localhost:3001/serviceA3                                                                             

3) Abrir Zikpig entrando a esta URL: http://localhost:9411/zipkin

4) Por ultimo "Run Query"

# Como probar la concurrencia

1) Primero levantar los servicios con "npm run dev"

2) Luego usar estos tres comandos en otro terminal:

npx autocannon -c 500 -d 20 -m POST http://localhost:3001/serviceA1

npx autocannon -c 500 -d 20 -m POST http://localhost:3001/serviceA2                            

npx autocannon -c 500 -d 20 -m POST http://localhost:3001/serviceA3

3) Abrir Zikpig con esta URL: http://localhost:9411/zipkin

4) Clikear "Run Query"

# ¿Como funciona el proyecto?

El proyecto utiliza OpenTelemetry para realizar el tracing distribuido de varios microservicios. Cada servicio tiene configurado OpenTelemetry, que instrumenta las operaciones y genera traces compuestos por diferentes spans. Estos datos se envían mediante OTLP al OpenTelemetry Collector, que los recibe y los exporta hacia Zipkin. Zipkin utiliza Elasticsearch como almacenamiento de los spans, permitiendo después visualizarlos desde su interfaz web. Finalmente, zipkin-dependencies analiza los spans almacenados en Elasticsearch, detecta las relaciones entre los servicios y genera la información necesaria para mostrar el grafo de dependencias.