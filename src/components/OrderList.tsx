import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import type { Order } from '../types';
import { OrderCard } from './OrderCard';
import { useGameStore } from '../hooks/useGameStore';

interface OrderListProps {
  disabled?: boolean;
  highlightOptimal?: boolean;
}

export function OrderList({ disabled = false, highlightOptimal = false }: OrderListProps) {
  const { currentOrder, optimalOrder, actions } = useGameStore();
  const displayOrders = highlightOptimal ? optimalOrder : currentOrder;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = displayOrders.findIndex((o) => o.id === active.id);
      const newIndex = displayOrders.findIndex((o) => o.id === over.id);
      const newOrder = arrayMove(displayOrders, oldIndex, newIndex);
      actions.reorderOrders(newOrder);
    }
  };

  const optimalIds = optimalOrder.map((o) => o.id);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={displayOrders.map((o) => o.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-col gap-3">
          {displayOrders.map((order, index) => (
            <div
              key={order.id}
              style={{ animationDelay: `${index * 80}ms` }}
              className="animate-float-up"
            >
              <OrderCard
                order={order}
                index={index}
                disabled={disabled}
                isOptimal={highlightOptimal || optimalIds[index] === order.id}
              />
            </div>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
