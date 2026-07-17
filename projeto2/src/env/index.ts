import 'dotenv/config'
import z from 'zod'

// process.env

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  DATABASE_URL: z.string(),
  PORT: z.number().default(3333),
})

const _env = envSchema.safeParse(process.env)

if (_env.success === false) {
  console.error('invalid enviroment variable', _env.error.format())

  throw new Error('invalid enviroment viriable')
}

export const env = _env.data
