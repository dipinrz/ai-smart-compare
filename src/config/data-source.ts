import "reflect-metadata";
import typeorm = require("typeorm");
import { Product } from "../entities/product";
import { CompareBag } from "../entities/compare_bag";

export const AppDataSource = new typeorm.DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres", // your pg username
  password: "root", // your pg password
  database: "compareai", // your database name
  synchronize: true, // auto create tables (for dev only)
  logging: true,
  entities: [Product, CompareBag],
});
