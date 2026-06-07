// conditionNode.js — Routes flow down a true or false branch based on a condition string.

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '{{value}} > 0');

  const handles = [
    { id: `${id}-input`, type: 'target', position: Position.Left },
    { id: `${id}-true`, type: 'source', position: Position.Right, style: { top: '35%' } },
    { id: `${id}-false`, type: 'source', position: Position.Right, style: { top: '65%' } },
  ];

  return (
    <BaseNode id={id} title="Condition" handles={handles}>
      <label>
        If:
        <input
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          className="dark:bg-gray-700 dark:text-gray-200"
          style={{ marginLeft: 4, width: '100%' }}
        />
      </label>
      <div style={{ fontSize: '11px', color: '#999', display: 'flex', justifyContent: 'space-between' }}>
        <span>← input</span>
        <div>
          <div>true →</div>
          <div>false →</div>
        </div>
      </div>
    </BaseNode>
  );
};
