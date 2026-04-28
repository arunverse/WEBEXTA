import { create } from 'zustand';

interface PrismState {
  isHovered: boolean;
  isClicked: boolean;
  targetPosition: [number, number, number] | null;
  setHovered: (hovered: boolean, pos?: [number, number, number]) => void;
  setClicked: (clicked: boolean) => void;
}

export const usePrismStore = create<PrismState>((set) => ({
  isHovered: false,
  isClicked: false,
  targetPosition: null,
  setHovered: (hovered, pos) => set({ isHovered: hovered, targetPosition: pos || null }),
  setClicked: (clicked) => set({ isClicked: clicked }),
}));
