export interface Topping {
  id: string;
  name: string;
  emoji: string;
  extraTime: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmoji: string;
  toppings: Topping[];
  baseTime: number;
  totalTime: number;
}

export interface ScheduleResult {
  orderId: string;
  order: Order;
  startTime: number;
  endTime: number;
  waitTime: number;
}

export interface Rating {
  grade: 'A' | 'B' | 'C' | 'D' | 'E';
  averageWaitTime: number;
  optimalAverageWaitTime: number;
  difference: number;
  message: string;
}
