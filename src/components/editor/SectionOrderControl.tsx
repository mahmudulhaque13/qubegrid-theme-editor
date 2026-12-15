"use client";

import React from "react";
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { StorefrontSectionId } from "@/types/theme";

interface SectionOrderControlProps {
  order: StorefrontSectionId[];
  onChange: (nextOrder: StorefrontSectionId[]) => void;
  description?: string;
}

const SECTION_META: Record<
  StorefrontSectionId,
  { title: string; subtitle: string }
> = {
  hero: {
    title: "Hero Banner",
    subtitle: "Full-width headline, subheading, and CTA button",
  },
  featuredProducts: {
    title: "Featured Products",
    subtitle: "Curated product grid showcase",
  },
};

function SortableSectionItem({ id }: { id: StorefrontSectionId }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const meta = SECTION_META[id];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-2.5 rounded-lg border bg-white p-2.5 transition-shadow ${
        isDragging
          ? "z-10 border-indigo-500 shadow-md ring-2 ring-indigo-500/20"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <button
        type="button"
        aria-label={`Reorder ${meta.title}`}
        className="cursor-grab touch-none rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-800">{meta.title}</p>
        <p className="truncate text-[11px] text-slate-500">{meta.subtitle}</p>
      </div>
    </div>
  );
}

export function SectionOrderControl({
  order,
  onChange,
  description,
}: SectionOrderControlProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = order.indexOf(active.id as StorefrontSectionId);
    const newIndex = order.indexOf(over.id as StorefrontSectionId);

    if (oldIndex !== -1 && newIndex !== -1) {
      onChange(arrayMove(order, oldIndex, newIndex));
    }
  };

  return (
    <div className="space-y-2">
      <DndContext
        id="section-order-dnd"
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {order.map((sectionId) => (
              <SortableSectionItem key={sectionId} id={sectionId} />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {description && (
        <p className="text-[11px] leading-relaxed text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}
