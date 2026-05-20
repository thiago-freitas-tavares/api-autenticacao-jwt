import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../helpers/api-erros";
import { userRepository } from "../repositories/userRepository";
import jwt from 'jsonwebtoken';

// criamos esse middleware de autenticação para validação se o usuário está logado ou não em vários end points com rotas protegidas na aplicação

type JwtPayload = {
  id: number;
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const { authorization } = req.headers; // obter token do header (cabeçalho) da requisição
  
    if (!authorization) {
      throw new UnauthorizedError('Não autorizado');
    }

    // no Postman > Authorization > Bearer Token
    const token = authorization.split(' ')[1] // splitar o Bearer + token e pegar somente o token

    const{ id } = jwt.verify(token, process.env.JWT_PASS ?? '') as JwtPayload // retorna o id do usuário, caso o token exista
    
    const user = await userRepository.findOneBy({ id });

    if (!user) { // checa se o id retornado existe no banco de dados
      throw new UnauthorizedError('Não autorizado');
    }

    const { password:_, ...loggedUser } = user; // se o id existe, retira o password

    req.user = loggedUser; // temos que criar módulos para sobrescrever os tipos do express, adicionando novas propriedades

    next();
}