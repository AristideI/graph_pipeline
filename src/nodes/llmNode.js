// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const handles = [
    { id: `${id}-system`, type: 'target', position: Position.Left, style: { top: '33%' } },
    { id: `${id}-prompt`, type: 'target', position: Position.Left, style: { top: '66%' } },
    { id: `${id}-response`, type: 'source', position: Position.Right },
  ];

  return (
    <BaseNode id={id} title="LLM" handles={handles}>
      <span style={{ color: '#555', fontSize: '11px' }}>This is a LLM.</span>
      <div style={{ fontSize: '10px', color: '#999' }}>
        <div>← system</div>
        <div>← prompt</div>
        <div style={{ textAlign: 'right' }}>response →</div>
      </div>
    </BaseNode>
  );
};
