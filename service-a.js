const otelConfig = require('./modelOtelConfig');
const configOtel = new otelConfig({serviceName: "service-a"});

const express = require('express')
const axios = require('axios')
const app = express()
const crypto = require('crypto');
const http = require('http');

app.use(express.json())

configOtel.createTrace("service-a")

app.post('/serviceA1', async (req, res) => {

    
    const key = crypto.randomBytes(16).toString("hex");

    try {

        console.log('\x1b[36m%s\x1b[0m', 'Service A1 -> Service B1');

        const response = await axios.post(
            'http://localhost:3002/serviceB1',
            { amount: 100 },
            { 
                httpAgent: new http.Agent({ keepAlive: true })
            }
        );

        res.json({
            message: 'orden creada',
            payment: response.data
        });

    } finally {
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