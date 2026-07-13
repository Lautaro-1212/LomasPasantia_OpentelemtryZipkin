const otelConfig = require('./modelOtelConfig');
const configOtel = new otelConfig({serviceName: "service-b"});
const express = require('express')
const axios = require('axios')

const app = express()

app.use(express.json())

configOtel.createTrace("service-b")

app.post('/serviceB1', async (req, res) => {

    let span 
    let ctxB1

    try {

        console.log('\x1b[36m%s\x1b[0m', 'Service B1 -> Service D');

        const response = await axios.post(
          'http://localhost:3004/serviceD',
           { amount: 100 }
        );

        res.json({
          status:'ok'
        });

    } finally {
    }

})

app.post('/serviceB2', async (req, res) => {

  const span = tracer.startSpan('B2');

    try{
      await context.with(
        trace.setSpan(context.active(), span),
        async () => {
          console.log('Service B2 -> Service C2')

            const response = await axios.post(
                'http://localhost:3003/serviceC2',
                { amount: 100 }
            );

          res.json({ status: 'ok' })
        }
      )
    } finally {
      span.end()
    }
})

app.listen(3002, () => {
  console.log('Service B en 3002')
})