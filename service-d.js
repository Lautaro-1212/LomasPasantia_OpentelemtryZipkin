process.env.OTEL_SERVICE_NAME = 'service-d';

require('./otel')
const { context, trace } = require('@opentelemetry/api');
const express = require('express')

const app = express()

app.use(express.json())

const tracer = trace.getTracer('user-repository');

app.post('/serviceD', async (req, res) => {

  const span = tracer.startSpan('D');

    try{
      await context.with(
        trace.setSpan(context.active(), span),
        async () => {
          console.log('Request de A1 llego exitosamente a D')

          res.json({ status: 'ok' })
        }
      )
    } finally {
      span.end()
    }
})  

app.listen(3004, () => {
  console.log('Service D en 3004')
})