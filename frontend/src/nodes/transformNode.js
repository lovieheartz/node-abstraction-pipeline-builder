// transformNode.js - Data transformation node
import BaseNode from './BaseNode';
import { Shuffle } from 'lucide-react';

export const TransformNode = ({ id, data }) => {
  const config = {
    icon: Shuffle,
    title: 'Transform',
    color: '#14b8a6',
    inputs: [{ id: 'input', label: 'Input' }],
    outputs: [{ id: 'output', label: 'Output' }],
    fields: [
      {
        type: 'select',
        name: 'operation',
        label: 'Operation',
        options: [
          { value: 'uppercase', label: 'Uppercase' },
          { value: 'lowercase', label: 'Lowercase' },
          { value: 'trim', label: 'Trim' },
          { value: 'reverse', label: 'Reverse' },
          { value: 'json-parse', label: 'Parse JSON' },
        ],
      },
      {
        type: 'textarea',
        name: 'customScript',
        label: 'Custom Script',
        placeholder: 'JavaScript transformation code...',
        rows: 3,
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="transform" />;
};
