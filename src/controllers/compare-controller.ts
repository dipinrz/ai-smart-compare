import { aiInsightService } from "../services/ai-insight-service";
import compareBagService from "../services/compare-bag-service";

export const compareBagController = {
  create: (data: any) => {
    return compareBagService.create(data);
  },
  update: (id: string, data: any) => {
    return compareBagService.update(id, data);
  },
  remove: (id: string) => {
    return compareBagService.remove(id);
  },
  getAll: () => {
    return compareBagService.getAll();
  },
  getById: (id: string) => {
    return compareBagService.getById(id);
  },

  generateInsight: async (id: string) => {
    const bag = await compareBagService.getById(id);
    if (!bag) throw new Error("Compare bag not found");

    // Assuming aiInsightService is imported correctly
    const insights = await aiInsightService(bag.products);
    return insights;
  },
};
