// databaseNode.js - Database operations node
import BaseNode from './BaseNode';
import { Database } from 'lucide-react';

export const DatabaseNode = ({ id, data }) => {
  const config = {
    icon: Database,
    title: 'Database',
    color: '#a855f7',
    inputs: [
      { id: 'query', label: 'Query' },
      { id: 'params', label: 'Parameters' },
    ],
    outputs: [
      { id: 'result', label: 'Result' },
      { id: 'error', label: 'Error' },
    ],
    fields: [
      {
        type: 'select',
        name: 'dbType',
        label: 'Database Type',
        options: [
          { value: 'postgresql', label: 'PostgreSQL' },
          { value: 'mysql', label: 'MySQL' },
          { value: 'mongodb', label: 'MongoDB' },
          { value: 'redis', label: 'Redis' },
        ],
      },
      {
        type: 'select',
        name: 'operation',
        label: 'Operation',
        options: [
          { value: 'select', label: 'SELECT' },
          { value: 'insert', label: 'INSERT' },
          { value: 'update', label: 'UPDATE' },
          { value: 'delete', label: 'DELETE' },
        ],
      },
      {
        type: 'textarea',
        name: 'queryString',
        label: 'Query',
        placeholder: 'SELECT * FROM users WHERE id = ?',
        rows: 3,
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="database" />;
};
