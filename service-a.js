process.env.OTEL_SERVICE_NAME = 'service-a';

require('./otel')
const { trace, context } = require('@opentelemetry/api');
const express = require('express')
const axios = require('axios')

const app = express()

app.use(express.json())

const tracer = trace.getTracer('orden-service');

app.post('/serviceA1', async (req, res) => {

    const span = tracer.startSpan('A1');

    try {

        await context.with(
            trace.setSpan(context.active(), span),
            async () => {

                console.log('Service A1 -> Service B1');

                const response = await axios.post(
                    'http://localhost:3002/serviceB1',
                    { amount: 100 }
                );

                res.json({
                    message: 'orden creada',
                    payment: response.data
                });

            }
        );

    } finally {
        span.end();
    }

})

app.post('/serviceA2', async (req, res) =>{
    const span = tracer.startSpan('A2');

    try {

        await context.with(
            trace.setSpan(context.active(), span),
            async () => {

                console.log('Service A2 -> Service B2');

                const response = await axios.post(
                    'http://localhost:3002/serviceB2',
                    { amount: 100 }
                );

                res.json({
                    message: 'cuenta verificar',
                    payment: response.data
                });

            }
        );

    } finally {
        span.end();
    }
})

app.post('/serviceA3', async (req, res) =>{
    const span = tracer.startSpan('A3');

    try {

        await context.with(
            trace.setSpan(context.active(), span),
            async () => {

                console.log('Service A3 -> Service C1');

                const response = await axios.post(
                    'http://localhost:3003/serviceC1',
                    { amount: 100 }
                );

                res.json({
                    message: 'cuenta verificar',
                    payment: response.data
                });
            }
        );

    } finally {
        span.end();
    }
})


app.listen(3001, () => {
  console.log('Service A en 3001')
})