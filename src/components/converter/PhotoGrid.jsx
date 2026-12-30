import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  GripVertical,
  RotateCw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { formatBytes } from '../../utils/fileHelpers';

export default function PhotoGrid({
  photos,
  onReorder,
  onRotate,
  onEdit,
  onDelete,
}) {
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);

  const handleDragStart = (index) => {
    setDragIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== index) {
      setOverIndex(index);
    }
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (dragIndex !== null && dragIndex !== dropIndex) {
      onReorder(dragIndex, dropIndex);
    }
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {photos.map((photo, index) => {
        const isDragging = dragIndex === index;
        const isOver = overIndex === index;
        const filterStyle = {
          filter: `brightness(${100 + (photo.brightness || 0)}%) contrast(${
            100 + (photo.contrast || 0)
          }%) ${
            photo.filter === 'grayscale' || photo.filter === 'document'
              ? 'grayscale(100%)'
              : ''
          }`,
          transform: `rotate(${photo.rotation || 0}deg)`,
        };

        return (
          <div
            key={photo.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={handleDragEnd}
            className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-150 dark:bg-slate-900 ${
              isDragging ? 'opacity-50 scale-95' : ''
            } ${
              isOver
                ? 'border-blue-500 ring-2 ring-blue-500/40'
                : 'border-slate-200 hover:border-blue-300 dark:border-slate-800 dark:hover:border-blue-600/60'
            }`}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-grab active:cursor-grabbing">
                <GripVertical className="h-3.5 w-3.5 text-slate-400" />
                <span>#{index + 1}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onRotate(photo.id)}
                  title="Rotate 90°"
                  aria-label={`Rotate ${photo.name}`}
                  className="rounded-md p-1 text-slate-500 hover:bg-slate-200/70 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-blue-400"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onEdit(photo)}
                  title="Crop & Edit"
                  aria-label={`Edit ${photo.name}`}
                  className="rounded-md p-1 text-slate-500 hover:bg-slate-200/70 hover:text-purple-600 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-purple-400"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(photo.id)}
                  title="Remove photo"
                  aria-label={`Delete ${photo.name}`}
                  className="rounded-md p-1 text-slate-500 hover:bg-red-100 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/60 dark:hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Thumbnail */}
            <div
              onClick={() => onEdit(photo)}
              className="relative flex h-40 cursor-pointer items-center justify-center overflow-hidden bg-slate-100 p-2 dark:bg-slate-950/60"
            >
              <img
                src={photo.previewUrl}
                alt={photo.name}
                style={filterStyle}
                className="max-h-full max-w-full rounded object-contain transition-transform duration-200"
              />
              {photo.isEdited && (
                <span className="absolute bottom-2 left-2 rounded-md bg-purple-600/90 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  Edited
                </span>
              )}
            </div>

            {/* Footer Info + Touch Reorder */}
            <div className="flex items-center justify-between gap-1 px-2.5 py-2 text-xs">
              <div className="min-w-0">
                <p className="truncate font-medium text-slate-800 dark:text-slate-200">
                  {photo.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {photo.width}&times;{photo.height} &bull; {formatBytes(photo.size)}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => onReorder(index, index - 1)}
                  aria-label="Move earlier"
                  className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={index === photos.length - 1}
                  onClick={() => onReorder(index, index + 1)}
                  aria-label="Move later"
                  className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
