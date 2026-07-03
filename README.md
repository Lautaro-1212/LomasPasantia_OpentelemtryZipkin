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