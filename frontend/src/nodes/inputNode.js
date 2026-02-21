// inputNode.js
import BaseNode from './BaseNode';
import { FileInput } from 'lucide-react';

export const InputNode = ({ id, data }) => {
  const config = {
    icon: FileInput,
    title: 'Input',
    color: '#10b981',
    outputs: [{ id: 'output', label: 'Output' }],
    fields: [
      {
        type: 'text',
        name: 'inputName',
        label: 'Name',
        placeholder: 'Enter input name',
      },
      {
        type: 'select',
        name: 'inputType',
        label: 'Type',
        options: [
          { value: 'text', label: 'Text' },
          { value: 'file', label: 'File' },
          { value: 'number', label: 'Number' },
        ],
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="input" />;
};