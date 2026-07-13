const otelConfig = require('./modelOtelConfig');
const configOtel = new otelConfig({serviceName: "service-c"});
const express = require('express')
const axios = require('axios')

const app = express()

app.use(express.json())

configOtel.createTrace("service-c")

app.post('/serviceC1', async (req, res) => {

    try{
      console.log('Request de A3 llego exitosamente a C1')

      res.json({ status: 'ok' })
    }
    finally {
    }
})

app.post('/serviceC2', async (req, res) => {

    try{
      console.log('Request de A2 llego existosamente a C2')

      res.json({ status: 'ok' })
    }finally {
    }
})

app.listen(3003, () => {
  console.log('Service C en 3003')
})