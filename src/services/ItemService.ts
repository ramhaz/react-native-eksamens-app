// src/services/itemService.ts
import type { Item, ItemCreate } from "../models/Item";

const API_BASE = "https://anbo-salesitems.azurewebsites.net/api";
const ITEMS_PATH = "/SalesItems"; 

export async function fetchItems(): Promise<Item[]> {
  const res = await fetch(`${API_BASE}${ITEMS_PATH}`);
  if (!res.ok) throw new Error("Failed to load items");
  return await res.json();
}

export async function addItem(item: ItemCreate): Promise<Item> {
  const res = await fetch(`${API_BASE}${ITEMS_PATH}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  });
  if (!res.ok) throw new Error("Failed to create item");
  return await res.json();
}

export async function deleteItem(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}${ITEMS_PATH}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete item");
}

