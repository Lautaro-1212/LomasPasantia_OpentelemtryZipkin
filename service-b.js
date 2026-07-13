const otelConfig = require('./modelOtelConfig');
const configOtel = new otelConfig({serviceName: "service-b"});
const express = require('express')
const axios = require('axios')
const http = require('http');

const app = express()

app.use(express.json())

configOtel.createTrace("service-b")

app.post('/serviceB1', async (req, res) => {

    try {

      console.log('\x1b[36m%s\x1b[0m', 'Service B1 -> Service D');

      const response = await axios.post(
        'http://localhost:3004/serviceD',
        { amount: 100 },
        { httpAgent: new http.Agent({ keepAlive: true }) }
      );

      res.json({
        status:'ok'
      });

    } finally {
    }

})

app.post('/serviceB2', async (req, res) => {
    try{
          console.log('Service B2 -> Service C2')

          const response = await axios.post(
            'http://localhost:3003/serviceC2',
          { amount: 100 },
          { httpAgent: new http.Agent({ keepAlive: true }) }
        );

      res.json({ status: 'ok' })
    }finally {
    }
})

app.listen(3002, () => {
  console.log('Service B en 3002')
})