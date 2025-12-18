// src/repositories/ItemRepository.ts
import type { Item, ItemCreate } from "../models/Item";
import * as services from "../services/ItemService";

export async function getAllItems(): Promise<Item[]> {
  return services.fetchItems();
}

export async function createItem(item: ItemCreate) {
  return services.addItem(item);
}

export async function removeItem(id: number) {
  return services.deleteItem(id);
}