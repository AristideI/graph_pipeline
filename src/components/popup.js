import { useEffect, useRef } from 'react';
import { useStore } from '../store';

const NODE_TYPES = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm',         label: 'LLM' },
  { type: 'customOutput',label: 'Output' },
  { type: 'text',        label: 'Text' },
  { type: 'note',        label: 'Note' },
  { type: 'math',        label: 'Math' },
  { type: 'condition',   label: 'Condition' },
  { type: 'api',         label: 'API Request' },
  { type: 'transform',   label: 'Transform' },
];

export const AddNodePopup = ({ onClose, buttonRef }) => {
  const ref = useRef(null);
  const getNodeID = useStore((s) => s.getNodeID);
  const addNode   = useStore((s) => s.addNode);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const outsidePopup  = ref.current && !ref.current.contains(e.target);
      const outsideButton = buttonRef?.current && !buttonRef.current.contains(e.target);
      if (outsidePopup && outsideButton) onClose();
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose, buttonRef]);

  const handleAdd = (type) => {
    const id = getNodeID(type);
    addNode({
      id,
      type,
      position: { x: 200, y: 200 },
      data: { id, nodeType: type },
    });
    onClose();
  };

  return (
    <div
      ref={ref}
      className="absolute bottom-14 left-0 z-20 bg-white border border-gray-200 rounded-xl shadow-xl w-56 py-2 overflow-hidden"
    >
      <p className="px-4 py-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">
        Add Node
      </p>
      {NODE_TYPES.map(({ type, label }) => (
        <button
          key={type}
          onClick={() => handleAdd(type)}
          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-[#fe9800] transition-colors"
        >
          {label}
        </button>
      ))}
    </div>
  );
};
