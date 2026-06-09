import { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';

export function HelpModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/80 text-sauce-500 border border-pancake-200 hover:bg-white transition-all shadow-sm"
        title="玩法说明"
      >
        <HelpCircle size={20} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sauce-500/50 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl animate-bounce-in">
            <div className="flex items-start justify-between mb-4">
              <h2 className="font-display text-2xl text-sauce-500">🎮 玩法说明</h2>
              <button
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg hover:bg-sauce-500/10 transition-colors"
              >
                <X size={24} className="text-sauce-500" />
              </button>
            </div>

            <div className="space-y-4 text-sauce-500">
              <div className="bg-pancake-50 rounded-xl p-4">
                <div className="font-bold mb-1">🎯 游戏目标</div>
                <p className="text-sm">
                  合理安排5位顾客的煎饼制作顺序，让<strong className="text-pancake-600">平均等待时间最短</strong>。
                </p>
              </div>

              <div className="bg-pancake-50 rounded-xl p-4">
                <div className="font-bold mb-1">📝 游戏规则</div>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li>基础煎饼制作需 <strong>30秒</strong></li>
                  <li>每加一种配料（鸡蛋、肠、辣条等）<strong>+10秒</strong></li>
                  <li>顾客等待时间 = 从排队到拿到煎饼的总时间</li>
                  <li>拖拽卡片调整制作顺序（从1到5）</li>
                </ul>
              </div>

              <div className="bg-fresh-400/10 rounded-xl p-4">
                <div className="font-bold mb-1 text-fresh-500">💡 小提示</div>
                <p className="text-sm">
                  这是经典的<strong>短作业优先（SJF）</strong>调度问题——
                  把制作时间<strong className="text-fresh-500">最短</strong>的订单先做，
                  能让整体等待时间最短！
                </p>
              </div>

              <div className="bg-orange-50 rounded-xl p-4">
                <div className="font-bold mb-1">⭐ 评级标准</div>
                <div className="text-sm grid grid-cols-5 gap-2 text-center">
                  <div><span className="text-2xl font-display text-green-500">A</span><div>完美</div></div>
                  <div><span className="text-2xl font-display text-pancake-500">B</span><div>{'<10%'}</div></div>
                  <div><span className="text-2xl font-display text-blue-500">C</span><div>{'<25%'}</div></div>
                  <div><span className="text-2xl font-display text-orange-500">D</span><div>{'<50%'}</div></div>
                  <div><span className="text-2xl font-display text-red-500">E</span><div>≥50%</div></div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="mt-6 w-full py-3 rounded-xl bg-pancake-500 text-white font-bold hover:bg-pancake-600 active:scale-95 transition-all"
            >
              开始游戏！
            </button>
          </div>
        </div>
      )}
    </>
  );
}
