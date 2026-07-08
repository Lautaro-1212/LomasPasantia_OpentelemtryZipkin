const { NodeSDK } = require('@opentelemetry/sdk-node');
const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');
const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-http');

const { resourceFromAttributes } = require('@opentelemetry/resources');
const { SemanticResourceAttributes } = require('@opentelemetry/semantic-conventions');

const exporter = new OTLPTraceExporter({
  url: 'http://localhost:4318/v1/traces'
})

const sdk = new NodeSDK({
  resource:resourceFromAttributes({
    [SemanticResourceAttributes.SERVICE_NAME]:
    process.env.OTEL_SERVICE_NAME || 'unknown-service'
  }),

  traceExporter: exporter,
  instrumentations: [  
    getNodeAutoInstrumentations({ 
        // HTTP (Axios, fetch, requests entrantes)
      '@opentelemetry/instrumentation-http': {
        enabled: true
      },

      // Express
      '@opentelemetry/instrumentation-express': {
        enabled: false  ,
        ignoreLayersType:['middleware']
      },

      // DNS
      '@opentelemetry/instrumentation-dns': {
        enabled: false
      },

      // FS
      '@opentelemetry/instrumentation-fs': {
        enabled: false
      },

      // Net
      '@opentelemetry/instrumentation-net': {
        enabled: false
      }
    })
  ]
})

console.log("Exporter:", exporter);

try{
  sdk.start()
  console.log("OTel iniciado")
}catch(err){
  console.error("Error iniciando OTel:", err)
}

