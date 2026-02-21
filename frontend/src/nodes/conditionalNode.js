// conditionalNode.js - Conditional branching node
import BaseNode from './BaseNode';
import { GitBranch } from 'lucide-react';

export const ConditionalNode = ({ id, data }) => {
  const config = {
    icon: GitBranch,
    title: 'Conditional',
    color: '#ec4899',
    inputs: [{ id: 'input', label: 'Input' }],
    outputs: [
      { id: 'true', label: 'True' },
      { id: 'false', label: 'False' },
    ],
    fields: [
      {
        type: 'select',
        name: 'operator',
        label: 'Operator',
        options: [
          { value: '==', label: 'Equals (==)' },
          { value: '!=', label: 'Not Equals (!=)' },
          { value: '>', label: 'Greater Than (>)' },
          { value: '<', label: 'Less Than (<)' },
          { value: '>=', label: 'Greater or Equal (>=)' },
          { value: '<=', label: 'Less or Equal (<=)' },
        ],
      },
      {
        type: 'text',
        name: 'compareValue',
        label: 'Compare Value',
        placeholder: 'Value to compare against...',
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="conditional" />;
};
