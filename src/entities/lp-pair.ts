import { Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({
  name: "lp_pair",
})
export class LiquidityPoolPair {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  active!: boolean;

  @Column()
  token0!: string;

  @Column()
  token1!: string;

  @Column()
  address!: string;

  @Column()
  fee!: number;

  @Column()
  tickerUpper!: number;

  @Column()
  tickerLower!: number;

  @UpdateDateColumn()
  updatedAt!: Date;

  @DeleteDateColumn()
  deletedAt!: Date;
}
