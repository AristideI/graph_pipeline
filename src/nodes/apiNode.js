// apiNode.js — Makes an HTTP request to a configurable endpoint.

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

const METHODS = ['GET', 'POST', 'PUT', 'DELETE'];

export const ApiNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || 'https://');
  const [method, setMethod] = useState(data?.method || 'GET');

  const handles = [
    { id: `${id}-body`, type: 'target', position: Position.Left },
    { id: `${id}-response`, type: 'source', position: Position.Right },
  ];

  return (
    <BaseNode id={id} title="API Request" handles={handles}>
      <label>
        Method:
        <select value={method} onChange={(e) => setMethod(e.target.value)} className="dark:bg-gray-700 dark:text-gray-200" style={{ marginLeft: 4 }}>
          {METHODS.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </label>
      <label>
        URL:
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="dark:bg-gray-700 dark:text-gray-200"
          style={{ marginLeft: 4, width: '100%' }}
        />
      </label>
    </BaseNode>
  );
};
