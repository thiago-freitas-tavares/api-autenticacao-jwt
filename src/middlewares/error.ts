import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../helpers/api-erros';

// qualquer exceção do código cai nesse middleware para tratar as informações e retornar o erro
export const errorMiddleware = (
	error: Error & Partial<ApiError>,
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const statusCode = error.statusCode ?? 500;
	const message = error.statusCode ? error.message : 'Internal Server Error';
	return res.status(statusCode).json({ message });
}
