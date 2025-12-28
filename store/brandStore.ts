import { create } from "zustand";
import { Brand } from "../types/brand";

interface BrandState {
  selectedBrand: Brand | null;
  setBrand: (brand: Brand) => void;
}

export const useBrandStore = create<BrandState>((set) => ({
  selectedBrand: null,
  setBrand: (brand) => set({ selectedBrand: brand }),
}));