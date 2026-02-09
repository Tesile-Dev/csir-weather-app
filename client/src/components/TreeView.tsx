import { useState } from 'react';
import type { OpenMeteoResponse } from '../types/weather';

interface TreeViewProps {
  data: OpenMeteoResponse;
}

export default function TreeView({ data }: TreeViewProps) {
  return (
    <div className="card font-mono text-sm">
      <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-4 font-sans">
        Interactive JSON Tree View
      </h3>
      <div className="bg-surface-900 rounded-lg p-4 overflow-x-auto">
        <TreeNode name="response" value={data} defaultOpen />
      </div>
    </div>
  );
}

interface TreeNodeProps {
  name: string;
  value: unknown;
  depth?: number;
  defaultOpen?: boolean;
}

function TreeNode({ name, value, depth = 0, defaultOpen = false }: TreeNodeProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const indent = depth * 20;

  // Primitive value
  if (value === null || value === undefined) {
    return (
      <div style={{ paddingLeft: indent }} className="py-0.5">
        <span className="text-primary-400">{name}</span>
        <span className="text-surface-500">: </span>
        <span className="text-surface-500 italic">null</span>
      </div>
    );
  }

  if (typeof value === 'string') {
    return (
      <div style={{ paddingLeft: indent }} className="py-0.5">
        <span className="text-primary-400">{name}</span>
        <span className="text-surface-500">: </span>
        <span className="text-emerald-400">"{value}"</span>
      </div>
    );
  }

  if (typeof value === 'number') {
    return (
      <div style={{ paddingLeft: indent }} className="py-0.5">
        <span className="text-primary-400">{name}</span>
        <span className="text-surface-500">: </span>
        <span className="text-amber-400">{value}</span>
      </div>
    );
  }

  if (typeof value === 'boolean') {
    return (
      <div style={{ paddingLeft: indent }} className="py-0.5">
        <span className="text-primary-400">{name}</span>
        <span className="text-surface-500">: </span>
        <span className="text-violet-400">{value.toString()}</span>
      </div>
    );
  }

  // Object or Array
  const isArray = Array.isArray(value);
  const entries = Object.entries(value as Record<string, unknown>);
  const bracket = isArray ? ['[', ']'] : ['{', '}'];
  const typeLabel = isArray ? `Array(${entries.length})` : `Object(${entries.length})`;

  return (
    <div style={{ paddingLeft: indent }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 py-0.5 hover:bg-surface-800 rounded px-1 -ml-1 transition-colors w-full text-left"
      >
        <span className={`text-xs transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}>
          ▶
        </span>
        <span className="text-primary-400">{name}</span>
        <span className="text-surface-500">: </span>
        {!isOpen && (
          <span className="text-surface-600 text-xs">
            {bracket[0]} {typeLabel} {bracket[1]}
          </span>
        )}
        {isOpen && <span className="text-surface-600">{bracket[0]}</span>}
      </button>

      {isOpen && (
        <>
          {entries.map(([key, val]) => (
            <TreeNode
              key={key}
              name={key}
              value={val}
              depth={depth + 1}
              defaultOpen={depth < 1}
            />
          ))}
          <div style={{ paddingLeft: indent }} className="text-surface-600">
            {bracket[1]}
          </div>
        </>
      )}
    </div>
  );
}
