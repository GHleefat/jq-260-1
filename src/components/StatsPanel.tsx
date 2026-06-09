import { useGameStore } from '../hooks/useGameStore';
import { calculateAverageWaitTime } from '../utils/scheduler';

export function StatsPanel() {
  const { currentOrder, optimalOrder } = useGameStore();
  const currentAvg = calculateAverageWaitTime(currentOrder);
  const optimalAvg = calculateAverageWaitTime(optimalOrder);
  const difference = optimalAvg === 0 ? 0 : ((currentAvg - optimalAvg) / optimalAvg) * 100;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      <div className="bg-white/80 backdrop-blur rounded-2xl p-4 border border-pancake-200 shadow-md">
        <div className="text-xs text-sauce-500/60 mb-1">当前平均等待时间</div>
        <div className="text-3xl font-display text-pancake-600">
          {currentAvg.toFixed(1)}
          <span className="text-lg ml-1">秒</span>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur rounded-2xl p-4 border border-fresh-400/30 shadow-md">
        <div className="text-xs text-sauce-500/60 mb-1">最优平均等待时间</div>
        <div className="text-3xl font-display text-fresh-500">
          {optimalAvg.toFixed(1)}
          <span className="text-lg ml-1">秒</span>
        </div>
      </div>

      <div className="col-span-2 md:col-span-1 bg-white/80 backdrop-blur rounded-2xl p-4 border border-sauce-500/20 shadow-md">
        <div className="text-xs text-sauce-500/60 mb-1">与最优解差距</div>
        <div className={`text-3xl font-display ${
          difference <= 0.01 ? 'text-fresh-500' : difference < 25 ? 'text-pancake-600' : 'text-orange-500'
        }`}>
          {difference <= 0.01 ? '完美！' : `+${difference.toFixed(1)}%`}
        </div>
      </div>
    </div>
  );
}
