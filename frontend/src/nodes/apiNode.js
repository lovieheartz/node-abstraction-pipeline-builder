// apiNode.js - API request node
import BaseNode from './BaseNode';
import { Globe } from 'lucide-react';

export const APINode = ({ id, data }) => {
  const config = {
    icon: Globe,
    title: 'API Request',
    color: '#06b6d4',
    inputs: [
      { id: 'url', label: 'URL' },
      { id: 'body', label: 'Body' },
    ],
    outputs: [
      { id: 'response', label: 'Response' },
      { id: 'error', label: 'Error' },
    ],
    fields: [
      {
        type: 'select',
        name: 'method',
        label: 'Method',
        options: [
          { value: 'GET', label: 'GET' },
          { value: 'POST', label: 'POST' },
          { value: 'PUT', label: 'PUT' },
          { value: 'DELETE', label: 'DELETE' },
          { value: 'PATCH', label: 'PATCH' },
        ],
      },
      {
        type: 'text',
        name: 'endpoint',
        label: 'Endpoint',
        placeholder: 'https://api.example.com/data',
      },
      {
        type: 'textarea',
        name: 'headers',
        label: 'Headers (JSON)',
        placeholder: '{"Authorization": "Bearer token"}',
        rows: 2,
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="api" />;
};
