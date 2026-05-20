import 'dotenv/config';
import 'reflect-metadata';
import { DataSource } from 'typeorm';

// configurações do typeORM
export const AppDataSource = new DataSource({
	type: 'postgres',
	url: process.env.DATABASE_URL,
	ssl: true,

	synchronize: true,
	
	entities: [`${__dirname}//**/entities/*.{ts,js}`],
	migrations: [`${__dirname}//**/migrations/*.{ts,js}`],
});
