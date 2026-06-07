// noteNode.js — A sticky-note style node with no handles (annotation only).

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || 'Add a note...');

  return (
    <BaseNode id={id} title="Note" handles={[]}>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        className="dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600"
        style={{ width: '100%', resize: 'vertical', fontSize: '12px', border: '1px solid #ddd', borderRadius: 4, padding: 4 }}
      />
    </BaseNode>
  );
};
