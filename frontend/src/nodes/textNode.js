// textNode.js - Enhanced with dynamic sizing and variable detection
import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';
import { Type } from 'lucide-react';
import '../styles/NodeStyles.css';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data.text || '');
  const [dynamicHandles, setDynamicHandles] = useState([]);
  const [dimensions, setDimensions] = useState({ width: 200, height: 100 });
  const textareaRef = useRef(null);

  // Extract variables from text and update handles
  useEffect(() => {
    const variablePattern = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...text.matchAll(variablePattern)];
    const variables = [...new Set(matches.map(match => match[1]))];
    setDynamicHandles(variables);

    // Update node data
    if (data.onChange) {
      data.onChange(id, { text, variables });
    }
  }, [text, id, data]);

  // Dynamic sizing based on content
  useEffect(() => {
    if (textareaRef.current) {
      const lineCount = text.split('\n').length;
      const contentLength = text.length;

      // Calculate dynamic dimensions
      const newHeight = Math.max(100, Math.min(400, 60 + lineCount * 20));
      const newWidth = Math.max(200, Math.min(500, 200 + Math.floor(contentLength / 3)));

      setDimensions({ width: newWidth, height: newHeight });

      // Auto-resize textarea
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div
      className="base-node text-node"
      style={{
        borderColor: '#3b82f6',
        width: `${dimensions.width}px`,
        minHeight: `${dimensions.height}px`,
      }}
    >
      {/* Node Header */}
      <div className="node-header" style={{ background: '#3b82f6' }}>
        <Type size={16} className="node-icon" />
        <span className="node-title">Text</span>
      </div>

      {/* Node Content */}
      <div className="node-content">
        <div className="node-field">
          <label className="field-label">Text Content</label>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleTextChange}
            placeholder="Enter text... Use {{ variableName }} for dynamic inputs"
            className="field-textarea text-node-textarea"
            style={{
              minHeight: '60px',
              resize: 'vertical',
            }}
          />
          {dynamicHandles.length > 0 && (
            <div className="variable-tags">
              {dynamicHandles.map((variable, index) => (
                <span key={index} className="variable-tag">
                  {variable}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Input Handles for Variables */}
      {dynamicHandles.map((variable, index) => (
        <Handle
          key={`var-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${variable}`}
          style={{
            top: `${((index + 1) * 100) / (dynamicHandles.length + 1)}%`,
            background: '#f59e0b',
          }}
          className="node-handle node-handle-variable"
        />
      ))}

      {/* Output Handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: '#3b82f6',
        }}
        className="node-handle"
      />
    </div>
  );
};
