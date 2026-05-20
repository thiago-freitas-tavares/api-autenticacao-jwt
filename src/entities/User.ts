import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('users') // decorator com nome da entidade
export class User {
// após criar as infos da tabela, já posso usar npm run migration:generate e npm run migration:run
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'text' })
  name: string;

  @Column({ type: 'text', unique: true })
  email: string;

  @Column({ type: 'text' })
  password: string;
}
