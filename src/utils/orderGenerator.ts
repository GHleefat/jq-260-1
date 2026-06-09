import type { Order, Topping } from '../types';

const AVAILABLE_TOPPINGS: Omit<Topping, 'id'>[] = [
  { name: '鸡蛋', emoji: '🍳', extraTime: 10 },
  { name: '火腿肠', emoji: '🌭', extraTime: 10 },
  { name: '辣条', emoji: '🌶️', extraTime: 10 },
  { name: '生菜', emoji: '🥬', extraTime: 10 },
  { name: '薄脆', emoji: '🥖', extraTime: 10 },
  { name: '肉松', emoji: '🥩', extraTime: 10 },
];

const CUSTOMERS = [
  { name: '王大爷', emoji: '👴' },
  { name: '李阿姨', emoji: '👵' },
  { name: '上班族', emoji: '👨‍💼' },
  { name: '学生妹', emoji: '👧' },
  { name: '程序员', emoji: '👨‍💻' },
  { name: '阿姨', emoji: '🧑‍🍳' },
  { name: '大叔', emoji: '🧔' },
  { name: '小朋友', emoji: '👦' },
  { name: '小姐姐', emoji: '👩' },
  { name: '外卖员', emoji: '🛵' },
];

const BASE_TIME = 30;

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function pickRandom<T>(arr: T[], min: number, max: number): T[] {
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  return shuffle(arr).slice(0, count);
}

export function generateOrders(count: number = 5): Order[] {
  const selectedCustomers = shuffle(CUSTOMERS).slice(0, count);

  return selectedCustomers.map((customer, index) => {
    const numToppings = Math.floor(Math.random() * 4);
    const selectedToppings = pickRandom(AVAILABLE_TOPPINGS, Math.max(0, numToppings - 1), numToppings);
    const toppingsWithId: Topping[] = selectedToppings.map((t, i) => ({
      ...t,
      id: `topping-${index}-${i}-${Date.now()}`,
    }));
    const totalExtra = toppingsWithId.reduce((sum, t) => sum + t.extraTime, 0);

    return {
      id: `order-${index}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      customerName: customer.name,
      customerEmoji: customer.emoji,
      toppings: toppingsWithId,
      baseTime: BASE_TIME,
      totalTime: BASE_TIME + totalExtra,
    };
  });
}
