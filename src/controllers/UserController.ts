import { Request, Response } from "express";
import { userRepository } from "../repositories/userRepository";
import { BadRequestError, UnauthorizedError } from "../helpers/api-erros";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { isDataView } from "node:util/types";

export class UserController {
  async create(req: Request, res: Response) { // controlador assíncrono de criação de usuário
    const { name, email, password } = req.body; // desestruturado
    
    const userExists = await userRepository.findOneBy({ email }); // promise é uma promesa de resultado futuro

    if (userExists) { // checa se email já existe (deve ser único)
      throw new BadRequestError('E-mail já existe'); // throw um erro do api-errors.ts, nesse caso, o 400
    }
    // para cadastrar o primeiro usuário, temos que criptografar sua senha (bcrypt) - npm install bcrypt
    const hashPassword = await bcrypt.hash(password, 10); // usar entre 8 e 10 de salt (nível de computador para criptografia)

    const newUser = userRepository.create({ // create não é uma promise
      name,
      email,
      password: hashPassword 
    });

    await userRepository.save(newUser); // salva o newUser no banco de dados através do metodo save do typeORM

    const { password: _, ...user } = newUser; // retira a senha  da estrutura de newUser e deixa o resto em uma constante user

    return res.status(201).json(user); // 201 = create e retorna todos os dados do usuário criado (menos password, no caso)
  }
  // instala npm install jsonwebtoken (JWT)
  async login(req: Request, res: Response) {
    const {email, password} = req.body;

    const user = await userRepository.findOneBy({ email });

    if (!user) { // checa se o email existe
      throw new BadRequestError('E-mail ou senha inválidos');
    }

    const verifyPass = await bcrypt.compare(password, user.password);  //compara password com hash e retorna booleano

    if (!verifyPass) { // checa se o password está correto
      throw new BadRequestError('E-mail ou senha inválidos');
    }
    // sign(infos que quero armazenar dentro do token, senha de validação de token gerado, opcionais: ex. tempo de expiração)
    const token = jwt.sign({ id: user.id }, process.env.JWT_PASS ?? '', { expiresIn: '8h' }); // apenas id e ?? '' caso retorne nulo

    const { password:_, ...userLogin } = user; // se a senha estiver correta, retira a senha

    return res.json({ user: userLogin, token: token }); // retorna dados do login e token
  }
  // para usuário acessar rotas protegidas na aplicação
  async getProfile(req: Request, res: Response) { // obter dados com base no token de login
    
    return res.json(req.user); // retorna dados do usuário logado
  }
}
