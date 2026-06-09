import type { Order, ScheduleResult } from '../types';

export function calculateSchedule(orders: Order[]): ScheduleResult[] {
  let currentTime = 0;

  return orders.map((order) => {
    const startTime = currentTime;
    const endTime = startTime + order.totalTime;
    const waitTime = endTime;
    currentTime = endTime;

    return {
      orderId: order.id,
      order,
      startTime,
      endTime,
      waitTime,
    };
  });
}

export function calculateAverageWaitTime(orders: Order[]): number {
  const results = calculateSchedule(orders);
  const totalWaitTime = results.reduce((sum, r) => sum + r.waitTime, 0);
  return totalWaitTime / orders.length;
}

export function getOptimalOrder(orders: Order[]): Order[] {
  return [...orders].sort((a, b) => a.totalTime - b.totalTime);
}

export function getTotalTime(orders: Order[]): number {
  return orders.reduce((sum, o) => sum + o.totalTime, 0);
}
