import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Token {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  chain_id!: number;

  @Column()
  authorized!: boolean;

  @Column()
  symbol!: string;

  @Column()
  address!: string;

  @Column()
  decimals!: number;
}
