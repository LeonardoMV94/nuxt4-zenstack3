import { Pool } from 'pg';
import { ZenStackClient } from '@zenstackhq/orm'
import { PostgresDialect } from '@zenstackhq/orm/dialects/postgres';
import type { ClientContract } from '@zenstackhq/orm';
import { PolicyPlugin } from '@zenstackhq/plugin-policy';
import { schema } from '~~/zenstack/schema'
import type { SchemaType } from '~~/zenstack/schema';

export type DbClient = ClientContract<SchemaType>;


export const db = new ZenStackClient(schema, {
    dialect: new PostgresDialect({
        pool: new Pool({
            connectionString: process.env.DATABASE_URL,
        }),
    }), 
    log: ['query', 'error'],
    procedures: {
        // aqui van las transactions
        
        // crearuna venta
        
    }
},);

export const authDB = db.$use(new PolicyPlugin())