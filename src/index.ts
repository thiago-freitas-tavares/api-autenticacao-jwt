import 'express-async-errors';
import express from 'express';
import { AppDataSource } from './data-source';
import { errorMiddleware } from './middlewares/error';
import routes from './routes';

AppDataSource.initialize().then(() => { // AppDataSource é o arquivo de conexão com o banco de dados usando o typeORM
	const app = express(); // configuração do express

	app.use(express.json());

	app.use(routes);

	app.use(errorMiddleware); // tratamento de erro que elimina try/catches
	return app.listen(process.env.PORT);
});
