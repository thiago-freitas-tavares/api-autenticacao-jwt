import { Router } from 'express';
import { UserController } from './controllers/UserController';
import { authMiddleware } from './middlewares/authMiddleware';

const routes = Router();

routes.post('/user', new UserController().create);
routes.post('/login', new UserController().login); // eu poderia criar um LoginController

routes.use(authMiddleware); // todas as rotas na sequência vão usar a autenticação

routes.get('/profile', new UserController().getProfile);

export default routes;
