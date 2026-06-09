import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import type { Order } from '../types';
import { cn } from '../lib/utils';

interface OrderCardProps {
  order: Order;
  index: number;
  disabled?: boolean;
  isOptimal?: boolean;
}

const orderColors = [
  'from-pancake-100 to-pancake-200 border-pancake-300',
  'from-orange-100 to-orange-200 border-orange-300',
  'from-amber-100 to-amber-200 border-amber-300',
  'from-yellow-100 to-yellow-200 border-yellow-300',
  'from-lime-100 to-lime-200 border-lime-300',
];

export function OrderCard({ order, index, disabled = false, isOptimal = false }: OrderCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: order.id, disabled });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  };

  const colorClass = orderColors[index % orderColors.length];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative bg-gradient-to-br rounded-2xl p-4 border-2 shadow-md',
        'transition-all duration-200',
        colorClass,
        isDragging && 'shadow-2xl scale-105 rotate-2',
        !disabled && 'hover:shadow-lg hover:-translate-y-1 cursor-grab active:cursor-grabbing',
        disabled && 'opacity-90',
        isOptimal && 'ring-2 ring-fresh-400 ring-offset-2'
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'flex items-center justify-center w-10 h-10 rounded-full text-2xl shrink-0',
            disabled ? 'bg-white/50' : 'bg-white shadow-inner'
          )}
        >
          {order.customerEmoji}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-display text-lg text-sauce-500">
              {order.customerName}
            </span>
            <span className={cn(
              'px-2 py-0.5 rounded-full text-xs font-bold text-white',
              order.totalTime <= 40 ? 'bg-fresh-500' : order.totalTime <= 50 ? 'bg-pancake-500' : 'bg-orange-500'
            )}>
              ⏱️ {order.totalTime}秒
            </span>
            {isOptimal && (
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-fresh-500 text-white animate-pulse">
                ⭐ 最优
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-1 mb-2">
            <span className="text-sm text-sauce-500/80">
              🥞 基础煎饼
            </span>
            {order.toppings.map((t) => (
              <span
                key={t.id}
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white/70 rounded-md text-sm"
                title={`${t.name} +${t.extraTime}秒`}
              >
                {t.emoji} {t.name}
              </span>
            ))}
          </div>

          {order.toppings.length > 0 && (
            <div className="text-xs text-sauce-500/60">
              基础 {order.baseTime}秒 + 配料 {order.toppings.length * 10}秒 = {order.totalTime}秒
            </div>
          )}
        </div>

        {!disabled && (
          <button
            {...attributes}
            {...listeners}
            className="p-2 rounded-lg hover:bg-white/50 transition-colors text-sauce-500/50 hover:text-sauce-500"
            title="拖拽排序"
          >
            <GripVertical size={20} />
          </button>
        )}
      </div>

      <div className="absolute -left-2 -top-2 w-8 h-8 rounded-full bg-sauce-500 text-white font-display text-sm flex items-center justify-center shadow-md">
        {index + 1}
      </div>
    </div>
  );
}
