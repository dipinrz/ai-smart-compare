import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Product } from "./product";

@Entity()
export class CompareBag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  ai_insight_description: string;

  @OneToMany(() => Product, (product) => product.compareBag)
  products: Product[];
}
