import productServices from "../services/product-services";

export const productController = {
  create: async (data: any) => {
    return await productServices.create(data);
  },
  update: async (id: string, data: any) => {
    return await productServices.update(id, data);
  },
  remove: async (id: string) => {
    return await productServices.remove(id);
  },
  getAll: async () => {
    return await productServices.getAll();
  },
  getById: async (id: string) => {
    return await productServices.getById(id);
  },
};
