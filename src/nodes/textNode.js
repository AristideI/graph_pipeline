// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const vars = [];
  const seen = new Set();
  let match;
  VAR_REGEX.lastIndex = 0;

  while ((match = VAR_REGEX.exec(text)) !== null) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      vars.push(name);
    }
  }
  return vars;
}

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [currText]);

  const variables = extractVariables(currText);

  const handles = [
    ...variables.map((varName, i) => ({
      id: `${id}-var-${varName}`,
      type: 'target',
      position: Position.Left,
      style: { top: `${60 + i * 22}px` },
      label: varName,
    })),
    ...variables.map((varName, i) => ({
      id: `${id}-output-${varName}`,
      type: 'source',
      position: Position.Right,
      style: { top: `${60 + i * 22}px` },
      label: varName,
    })),
  ];

  return (
    <BaseNode id={id} title="Text" handles={handles}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={1}
          className="dark:bg-gray-700 dark:text-gray-200"
          style={{
            width: '100%',
            resize: 'none',
            overflow: 'hidden',
            boxSizing: 'border-box',
            fontFamily: 'inherit',
            fontSize: 'inherit',
            padding: '2px 4px',
            borderRadius: 4,
            border: '1px solid #ccc',
          }}
        />
      </label>
      {variables.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, marginTop: 4 }}>
          {variables.map((v) => (
            <span key={v} style={{ fontSize: 10, color: '#888' }}>
              ← {v}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
