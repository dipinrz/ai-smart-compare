import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { CompareBag } from "./compare_bag";

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column("decimal", { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(() => CompareBag, compareBag => compareBag.products)
  compareBag: CompareBag;
}
