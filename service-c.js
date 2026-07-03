process.env.OTEL_SERVICE_NAME = 'service-c';

require('./otel')
const { context, trace } = require('@opentelemetry/api');
const express = require('express')

const app = express()

app.use(express.json())

const tracer = trace.getTracer('verificar-service');

app.post('/serviceC1', async (req, res) => {

  const span = tracer.startSpan('C1');

    try{
      await context.with(
        trace.setSpan(context.active(), span),
        async () => {
          console.log('Request de A3 llego exitosamente a C1')

          res.json({ status: 'ok' })
        }
      )
    } finally {
      span.end()
    }
})

app.post('/serviceC2', async (req, res) => {

  const span = tracer.startSpan('C2');

    try{
      await context.with(
        trace.setSpan(context.active(), span),
        async () => {
          console.log('Request de A2 llego existosamente a C2')

          res.json({ status: 'ok' })
        }
      )
    } finally {
      span.end()
    }
})

app.listen(3003, () => {
  console.log('Service C en 3003')
})