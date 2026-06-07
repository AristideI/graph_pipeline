// mathNode.js — Takes two numeric inputs and outputs the result of a chosen operation.

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const OPERATIONS = ['+', '-', '*', '/'];

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || '+');

  const handles = [
    { id: `${id}-a`, type: 'target', position: Position.Left, style: { top: '35%' } },
    { id: `${id}-b`, type: 'target', position: Position.Left, style: { top: '65%' } },
    { id: `${id}-result`, type: 'source', position: Position.Right },
  ];

  return (
    <BaseNode id={id} title="Math" handles={handles}>
      <div style={{ fontSize: '11px', color: '#999' }}>
        <div>← a</div>
        <div>← b</div>
      </div>
      <label>
        Operation:
        <select value={operation} onChange={(e) => setOperation(e.target.value)} className="dark:bg-gray-700 dark:text-gray-200" style={{ marginLeft: 4 }}>
          {OPERATIONS.map((op) => (
            <option key={op} value={op}>{op}</option>
          ))}
        </select>
      </label>
      <div style={{ fontSize: '11px', color: '#999', textAlign: 'right' }}>result →</div>
    </BaseNode>
  );
};
