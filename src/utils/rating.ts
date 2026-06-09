import type { Rating } from '../types';

export function calculateRating(
  currentAverage: number,
  optimalAverage: number
): Rating {
  const difference = optimalAverage === 0
    ? 0
    : ((currentAverage - optimalAverage) / optimalAverage) * 100;

  let grade: Rating['grade'];
  let message: string;

  if (difference <= 0.01) {
    grade = 'A';
    message = '完美！你是调度大师！🎉';
  } else if (difference < 10) {
    grade = 'B';
    message = '很棒！接近最优解了！👍';
  } else if (difference < 25) {
    grade = 'C';
    message = '不错，还有优化空间哦~ 🤔';
  } else if (difference < 50) {
    grade = 'D';
    message = '一般般，顾客等得有点久了 😅';
  } else {
    grade = 'E';
    message = '需要加油啦！试试短的先做？😢';
  }

  return {
    grade,
    averageWaitTime: currentAverage,
    optimalAverageWaitTime: optimalAverage,
    difference,
    message,
  };
}

export function getGradeColor(grade: Rating['grade']): string {
  const colors: Record<Rating['grade'], string> = {
    A: 'text-green-500',
    B: 'text-pancake-500',
    C: 'text-blue-500',
    D: 'text-orange-500',
    E: 'text-red-500',
  };
  return colors[grade];
}

export function getGradeBg(grade: Rating['grade']): string {
  const colors: Record<Rating['grade'], string> = {
    A: 'bg-green-100 border-green-400',
    B: 'bg-pancake-100 border-pancake-400',
    C: 'bg-blue-100 border-blue-400',
    D: 'bg-orange-100 border-orange-400',
    E: 'bg-red-100 border-red-400',
  };
  return colors[grade];
}
