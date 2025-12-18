// src/models/Item.ts
export type Item = {
  id: number;
  description: string;
  price: number;
  sellerEmail: string;
  sellerPhone: string;
  time: number;
  pictureUrl: string;
};
export type ItemCreate = Omit<Item, "id" | "time">;