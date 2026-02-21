// filterNode.js - Data filtering node
import BaseNode from './BaseNode';
import { Filter } from 'lucide-react';

export const FilterNode = ({ id, data }) => {
  const config = {
    icon: Filter,
    title: 'Filter',
    color: '#f59e0b',
    inputs: [{ id: 'input', label: 'Input' }],
    outputs: [
      { id: 'match', label: 'Match' },
      { id: 'no-match', label: 'No Match' },
    ],
    fields: [
      {
        type: 'select',
        name: 'condition',
        label: 'Condition',
        options: [
          { value: 'contains', label: 'Contains' },
          { value: 'equals', label: 'Equals' },
          { value: 'starts-with', label: 'Starts With' },
          { value: 'ends-with', label: 'Ends With' },
          { value: 'regex', label: 'Regex Match' },
        ],
      },
      {
        type: 'text',
        name: 'value',
        label: 'Value',
        placeholder: 'Filter value...',
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="filter" />;
};
