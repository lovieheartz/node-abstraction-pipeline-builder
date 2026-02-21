// BaseNode.js - Flexible node abstraction for creating various node types
import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import '../styles/NodeStyles.css';

const BaseNode = ({ id, data, type }) => {
  const [nodeData, setNodeData] = useState(data);
  const [dynamicHandles, setDynamicHandles] = useState([]);

  // Extract variables from text (for Text node functionality)
  useEffect(() => {
    if (data.type === 'text' && nodeData.text) {
      const variablePattern = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
      const matches = [...nodeData.text.matchAll(variablePattern)];
      const variables = [...new Set(matches.map(match => match[1]))];
      setDynamicHandles(variables);
    }
  }, [nodeData.text, data.type]);

  // Handle input changes
  const handleChange = (field, value) => {
    const newData = { ...nodeData, [field]: value };
    setNodeData(newData);
    if (data.onChange) {
      data.onChange(id, newData);
    }
  };

  // Get node configuration
  const config = data.config || {};
  const {
    icon: Icon,
    title = 'Node',
    color = '#6366f1',
    inputs = [],
    outputs = [],
    fields = [],
    showContent = true,
  } = config;

  return (
    <div className="base-node" style={{ borderColor: color }}>
      {/* Node Header */}
      <div className="node-header" style={{ background: color }}>
        {Icon && <Icon size={16} className="node-icon" />}
        <span className="node-title">{title}</span>
      </div>

      {/* Node Content */}
      {showContent && (
        <div className="node-content">
          {fields.map((field, index) => (
            <div key={index} className="node-field">
              {field.label && (
                <label className="field-label">{field.label}</label>
              )}
              {field.type === 'text' && (
                <input
                  type="text"
                  value={nodeData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className="field-input"
                />
              )}
              {field.type === 'textarea' && (
                <textarea
                  value={nodeData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className="field-textarea"
                  rows={field.rows || 3}
                  style={{
                    minHeight: field.autoSize ? 'auto' : undefined,
                    height: field.autoSize ? 'auto' : undefined,
                  }}
                />
              )}
              {field.type === 'select' && (
                <select
                  value={nodeData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="field-select"
                >
                  <option value="">Select...</option>
                  {field.options?.map((opt, i) => (
                    <option key={i} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}
              {field.type === 'number' && (
                <input
                  type="number"
                  value={nodeData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className="field-input"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          type="target"
          position={Position.Left}
          id={`${id}-input-${input.id || index}`}
          style={{
            top: `${((index + 1) * 100) / (inputs.length + 1)}%`,
            background: color,
          }}
          className="node-handle"
        />
      ))}

      {/* Dynamic Handles for Text Variables */}
      {dynamicHandles.map((variable, index) => (
        <Handle
          key={`dynamic-${variable}`}
          type="target"
          position={Position.Left}
          id={`${id}-var-${variable}`}
          style={{
            top: `${((inputs.length + index + 1) * 100) / (inputs.length + dynamicHandles.length + 1)}%`,
            background: '#f59e0b',
          }}
          className="node-handle node-handle-variable"
          title={variable}
        />
      ))}

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          type="source"
          position={Position.Right}
          id={`${id}-output-${output.id || index}`}
          style={{
            top: `${((index + 1) * 100) / (outputs.length + 1)}%`,
            background: color,
          }}
          className="node-handle"
        />
      ))}
    </div>
  );
};

export default BaseNode;