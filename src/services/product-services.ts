import { AppDataSource } from "../config/data-source";
const productRepo = AppDataSource.getRepository("Product");

const productServices = {
  create: async (data: any) => {
    const resp = await productRepo.save(data);

    return data;
  },
  update: async (id: string, data: any) => {
    const resp = await productRepo.update(id, data);
    return resp;
  },
  remove: async (id: string) => {
    const resp = await productRepo.delete(id);
    return resp;
  },
  getAll: async () => {
    const resp = await productRepo.find();
    console.log("call hit", resp);

    return resp;
  },
  getById: async (id: any) => {
    return await productRepo.findOne({ where: { id } });
  },
};

export default productServices;
