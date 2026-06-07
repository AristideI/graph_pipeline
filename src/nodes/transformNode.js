// transformNode.js — Applies a chosen string transformation to its input.

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const TRANSFORMS = ['uppercase', 'lowercase', 'trim', 'reverse', 'JSON.parse', 'JSON.stringify'];

export const TransformNode = ({ id, data }) => {
  const [transform, setTransform] = useState(data?.transform || 'uppercase');

  const handles = [
    { id: `${id}-input`, type: 'target', position: Position.Left },
    { id: `${id}-output`, type: 'source', position: Position.Right },
  ];

  return (
    <BaseNode id={id} title="Transform" handles={handles}>
      <label>
        Operation:
        <select
          value={transform}
          onChange={(e) => setTransform(e.target.value)}
          className="dark:bg-gray-700 dark:text-gray-200"
          style={{ marginLeft: 4, width: '100%' }}
        >
          {TRANSFORMS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>
    </BaseNode>
  );
};
