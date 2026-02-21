// Toolbar.js - Node palette and submit button
import React, { useState } from 'react';
import {
  FileInput,
  FileOutput,
  Brain,
  Type,
  Shuffle,
  Filter,
  Globe,
  GitBranch,
  Database,
  Send,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import './Toolbar.css';

const nodeCategories = [
  {
    category: 'Input/Output',
    nodes: [
      { type: 'input', label: 'Input', icon: FileInput, color: '#10b981' },
      { type: 'output', label: 'Output', icon: FileOutput, color: '#ef4444' },
    ],
  },
  {
    category: 'Processing',
    nodes: [
      { type: 'llm', label: 'LLM', icon: Brain, color: '#8b5cf6' },
      { type: 'text', label: 'Text', icon: Type, color: '#3b82f6' },
      { type: 'transform', label: 'Transform', icon: Shuffle, color: '#14b8a6' },
      { type: 'filter', label: 'Filter', icon: Filter, color: '#f59e0b' },
    ],
  },
  {
    category: 'Integration',
    nodes: [
      { type: 'api', label: 'API', icon: Globe, color: '#06b6d4' },
      { type: 'database', label: 'Database', icon: Database, color: '#a855f7' },
    ],
  },
  {
    category: 'Control',
    nodes: [
      { type: 'conditional', label: 'Conditional', icon: GitBranch, color: '#ec4899' },
    ],
  },
];

const Toolbar = ({ onSubmit }) => {
  const [collapsed, setCollapsed] = useState(false);

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className={`toolbar ${collapsed ? 'collapsed' : ''}`}>
      <div className="toolbar-header">
        <h2 className="toolbar-title">
          {!collapsed && 'Pipeline Builder'}
        </h2>
        <button
          className="toolbar-toggle"
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {!collapsed && (
        <>
          <div className="toolbar-content">
            {nodeCategories.map((category, idx) => (
              <div key={idx} className="node-category">
                <h3 className="category-title">{category.category}</h3>
                <div className="node-list">
                  {category.nodes.map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.type}
                        className="node-item"
                        draggable
                        onDragStart={(e) => onDragStart(e, node.type)}
                        style={{ borderLeftColor: node.color }}
                      >
                        <div
                          className="node-item-icon"
                          style={{ background: node.color }}
                        >
                          <Icon size={18} />
                        </div>
                        <span className="node-item-label">{node.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="toolbar-footer">
            <button className="submit-button" onClick={onSubmit}>
              <Send size={18} />
              <span>Submit Pipeline</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Toolbar;
