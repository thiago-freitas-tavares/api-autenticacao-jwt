import { User } from "../entities/User";

// arquivo de tipo do meu backend onde configuro informações do express

declare global {
  namespace Express {
    export interface Request { // para sobrescrever a interface Request
      user: Partial<User>; // pode vir sem password
    }
  }
}
