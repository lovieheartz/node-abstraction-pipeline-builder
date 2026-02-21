// llmNode.js
import BaseNode from './BaseNode';
import { Brain } from 'lucide-react';

export const LLMNode = ({ id, data }) => {
  const config = {
    icon: Brain,
    title: 'LLM',
    color: '#8b5cf6',
    inputs: [
      { id: 'system', label: 'System' },
      { id: 'prompt', label: 'Prompt' },
    ],
    outputs: [{ id: 'response', label: 'Response' }],
    fields: [
      {
        type: 'select',
        name: 'model',
        label: 'Model',
        options: [
          { value: 'gpt-4', label: 'GPT-4' },
          { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
          { value: 'claude-3', label: 'Claude 3' },
          { value: 'llama-2', label: 'Llama 2' },
        ],
      },
      {
        type: 'number',
        name: 'temperature',
        label: 'Temperature',
        placeholder: '0.7',
        min: 0,
        max: 2,
        step: 0.1,
      },
      {
        type: 'number',
        name: 'maxTokens',
        label: 'Max Tokens',
        placeholder: '2048',
        min: 1,
        max: 4096,
        step: 1,
      },
    ],
  };

  return <BaseNode id={id} data={{ ...data, config }} type="llm" />;
};
