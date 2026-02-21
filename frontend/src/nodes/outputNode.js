// outputNode.js
import BaseNode from './BaseNode';
import { FileOutput } from 'lucide-react';

export const OutputNode = ({ id, data }) => {
  const config = {
    icon: FileOutput,
    title: 'Output',
    color: '#ef4444',
    inputs: [{ id: 'input', label: 'Input' }],
    fields: [
      {
        type: 'text',
        name: 'outputName',
        label: 'Name',
        placeholder: 'Enter output name',
      },
      {
        type: 'select',
        name: 'outputType',
        label: 'Type',
        options: [
          { value: 'text', label: 'Text' },
          { value: 'file', label: 'File' },
          { value: 'image', label: 'Image' },
        ],
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="output" />;
};