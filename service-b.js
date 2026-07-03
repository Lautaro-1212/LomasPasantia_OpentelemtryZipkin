process.env.OTEL_SERVICE_NAME = 'service-b';

require('./otel')
const { context, trace } = require('@opentelemetry/api');
const express = require('express')
const axios = require('axios')

const app = express()

app.use(express.json())

const tracer = trace.getTracer('verificar-service');

app.post('/serviceB1', async (req, res) => {

  const span = tracer.startSpan('B1');

    try{
      await context.with(
        trace.setSpan(context.active(), span),
        async () => {
          console.log('Service B1 -> service D')

            const response = await axios.post(
                'http://localhost:3004/serviceD',
                { amount: 100 }
            );

          res.json({ status: 'ok' })
        }
      )
    } finally {
      span.end()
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