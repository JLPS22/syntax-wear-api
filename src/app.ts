// Require the framework and instantiate it

// ESM
import Fastify from 'fastify'
import 'dotenv/config'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const PORT = parseInt(process.env.PORT ?? '3000')
const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set')
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
})

const fastify = Fastify({
  logger: true
})

fastify.register(cors, {
    origin: true,
    credentials: true,
})

fastify.register(helmet, {
    contentSecurityPolicy: false,
})

// Declare a route
fastify.get('/', async (request, reply) => {
    return {
        message: 'E-commerce Syntax Wear API',
        version: '1.0.0',
        status: 'running',
    }
})

fastify.get('/health', async (request, reply) => {
    return {
        status: 'ok',
        timestamp: new Date().toISOString(),
    }
})

fastify.get('/products', async (request, reply) => {
  const products = await prisma.product.findMany({
    take: 5,
    orderBy: {
      id: 'asc',
    },
  })

  return products
})

// Run the server!
fastify.listen({ port: PORT }, function (err, address) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
  // Server is now listening on ${address}
})

export default fastify;