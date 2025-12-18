import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import type { Item, ItemCreate } from "../models/Item";
import * as repo from "../repositories/ItemRepository";

type ItemsContextType = {
  items: Item[];
  loading: boolean;
  error: string | null;
  addItem: (item: ItemCreate) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
  reload: () => Promise<void>;
};

const ItemsContext = createContext<ItemsContextType | undefined>(undefined);

export function ItemsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadItems() {
    try {
      setLoading(true);
      setError(null);
      const data = await repo.getAllItems();
      setItems(data);
    } catch (e) {
      setError("Could not load items");
    } finally {
      setLoading(false);
    }
  }

  async function addItem(item: ItemCreate) {
    await repo.createItem(item);
    await loadItems(); // 👈 refresh list after creating
  }

  async function removeItem(id: number) {
    await repo.removeItem(id);
    setItems((old) => old.filter((i) => i.id !== id));
  }

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <ItemsContext.Provider
      value={{ items, loading, error, addItem, removeItem, reload: loadItems }}
    >
      {children}
    </ItemsContext.Provider>
  );
}

export function useItems() {
  const value = useContext(ItemsContext);
  if (!value) {
    throw new Error("useItems must be used inside <ItemsProvider>");
  }
  return value;
}