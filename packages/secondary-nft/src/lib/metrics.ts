import client from 'prom-client'

// Create a single registry
const register = new client.Registry()

// Enable collection of default metrics
client.collectDefaultMetrics({
    register,
    prefix: 'nextjs_', // optional: prefix to avoid name clashes
    gcDurationBuckets: [0.001, 0.01, 0.1, 1] // optional: GC durations
})

export { register }
