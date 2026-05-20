import { AppDataSource } from "../data-source";
import { User } from "../entities/User";

// crio uma repositório para uma entidade à partir do typeORM
export const userRepository = AppDataSource.getRepository(User);
