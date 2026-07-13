const otelConfig = require('./modelOtelConfig');
const configOtel = new otelConfig({serviceName: "service-d"});
const express = require('express')

const app = express()

app.use(express.json())

configOtel.createTrace("service-d")

app.post('/serviceD', async (req, res) => {

  let span;

    try{
      console.log('Request de A1 llego exitosamente a D')
      res.json({
        status:'ok'
      });
    } finally {
    }
})  

app.listen(3004, () => {
  console.log('Service D en 3004')
})