import { AppDataSource } from "../config/data-source";
import { Product } from "../entities/product";
import { In } from "typeorm";

const productRepo = AppDataSource.getRepository("Product");
const compareBagRepo = AppDataSource.getRepository("CompareBag");

const compareBagService = {
  create: async (data: any) => {
    return await compareBagRepo.save(data);
  },
  update: async (id: string, data: any) => {
    const bag = await compareBagRepo.findOne({
      where: { id: parseInt(id) },
      relations: ["products"], // include relations if needed
    });

    if (!bag) throw new Error("Compare bag not found");

    // Update normal fields
    if (data.name) bag.name = data.name;

    // Update many-to-many relation correctly
    if (data.products) {
      // data.products is an array of product IDs
      const productRepo = AppDataSource.getRepository(Product);
      const products = await productRepo.find({
        where: { id: In(data.products) },
      });
      bag.products = products;
    }

    // Add a product to the bag (one by one)
    if (data.productId) {
      const productRepo = AppDataSource.getRepository(Product);
      const product = await productRepo.findOne({ where: { id: data.productId } });
      if (product) {
        // Only add if not already present
        if (!bag.products.some((p: Product) => p.id === product.id)) {
          bag.products.push(product);
        }
      }
    }

    return await compareBagRepo.save(bag);
  },
  remove: async (id: string) => {
    return await compareBagRepo.delete(id);
  },
  getAll: async () => {
    return await compareBagRepo.find();
  },
  getById: async (id: any) => {
    return await compareBagRepo.findOne({
      where: { id },
      relations: ["products"],
    });
  },
};
export default compareBagService;
