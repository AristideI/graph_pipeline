import {
  ClipboardType,
  Bot,
  StickyNote,
  SquareFunction,
  DraftingCompass,
  Move3d,
  Code,
  LogIn,
  LogOut,
} from 'lucide-react';

const NODES = [
  { type: 'customInput',  label: 'Input',     icon: LogIn },
  { type: 'customOutput', label: 'Output',    icon: LogOut },
  { type: 'llm',          label: 'LLM',       icon: Bot },
  { type: 'text',         label: 'Text',      icon: ClipboardType },
  { type: 'note',         label: 'Note',      icon: StickyNote },
  { type: 'math',         label: 'Math',      icon: SquareFunction },
  { type: 'condition',    label: 'Condition', icon: DraftingCompass },
  { type: 'transform',    label: 'Transform', icon: Move3d },
  { type: 'api',          label: 'API',       icon: Code },
];

const onDragStart = (event, nodeType) => {
  event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType }));
  event.dataTransfer.effectAllowed = 'move';
};

export const PipelineToolbar = () => {
  return (
    <div className="flex flex-col gap-1 p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-xl shadow-md">
      {NODES.map(({ type, label, icon: Icon }) => (
        <div
          key={type}
          draggable
          onDragStart={(e) => onDragStart(e, type)}
          title={label}
          className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-gray-700 hover:text-[#fe9800] dark:hover:text-[#fe9800] cursor-grab active:cursor-grabbing transition-colors"
        >
          <Icon size={20} />
        </div>
      ))}
    </div>
  );
};
