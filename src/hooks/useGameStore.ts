import { create } from 'zustand';
import type { Order, Rating } from '../types';
import { generateOrders } from '../utils/orderGenerator';
import { calculateAverageWaitTime, getOptimalOrder } from '../utils/scheduler';
import { calculateRating } from '../utils/rating';

interface GameState {
  orders: Order[];
  currentOrder: Order[];
  isSubmitted: boolean;
  rating: Rating | null;
  optimalOrder: Order[];
  showOptimalHint: boolean;
  actions: {
    generateOrders: () => void;
    reorderOrders: (newOrder: Order[]) => void;
    submitSchedule: () => void;
    toggleOptimalHint: () => void;
    resetGame: () => void;
  };
}

export const useGameStore = create<GameState>((set, get) => {
  const initialOrders = generateOrders(5);
  return {
    orders: initialOrders,
    currentOrder: initialOrders,
    isSubmitted: false,
    rating: null,
    optimalOrder: getOptimalOrder(initialOrders),
    showOptimalHint: false,
    actions: {
      generateOrders: () => {
        const newOrders = generateOrders(5);
        set({
          orders: newOrders,
          currentOrder: newOrders,
          isSubmitted: false,
          rating: null,
          optimalOrder: getOptimalOrder(newOrders),
          showOptimalHint: false,
        });
      },
      reorderOrders: (newOrder: Order[]) => {
        set({ currentOrder: newOrder });
      },
      submitSchedule: () => {
        const { currentOrder, optimalOrder } = get();
        const currentAvg = calculateAverageWaitTime(currentOrder);
        const optimalAvg = calculateAverageWaitTime(optimalOrder);
        const rating = calculateRating(currentAvg, optimalAvg);
        set({ isSubmitted: true, rating });
      },
      toggleOptimalHint: () => {
        set((state) => ({ showOptimalHint: !state.showOptimalHint }));
      },
      resetGame: () => {
        const { orders } = get();
        set({
          currentOrder: orders,
          isSubmitted: false,
          rating: null,
          showOptimalHint: false,
        });
      },
    },
  };
});
