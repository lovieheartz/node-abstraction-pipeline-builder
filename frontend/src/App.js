// App.js - Main application component
import { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import './App.css';

import { InputNode } from './nodes/inputNode';
import { OutputNode } from './nodes/outputNode';
import { LLMNode } from './nodes/llmNode';
import { TextNode } from './nodes/textNode';
import { TransformNode } from './nodes/transformNode';
import { FilterNode } from './nodes/filterNode';
import { APINode } from './nodes/apiNode';
import { ConditionalNode } from './nodes/conditionalNode';
import { DatabaseNode } from './nodes/databaseNode';

import Toolbar from './components/Toolbar';
import { submitPipeline } from './submit';

const nodeTypes = {
  input: InputNode,
  output: OutputNode,
  llm: LLMNode,
  text: TextNode,
  transform: TransformNode,
  filter: FilterNode,
  api: APINode,
  conditional: ConditionalNode,
  database: DatabaseNode,
};

const initialNodes = [];
const initialEdges = [];

const defaultEdgeOptions = {
  animated: true,
  markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 25,
    height: 25,
    color: '#ffffff',
  },
  style: {
    strokeWidth: 3,
    stroke: '#ffffff',
  },
};

let nodeId = 0;
const getNodeId = () => `node_${nodeId++}`;

function App() {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge({
      ...params,
      animated: true,
      markerEnd: {
        type: MarkerType.ArrowClosed,
        width: 25,
        height: 25,
        color: '#ffffff',
      },
      style: {
        strokeWidth: 3,
        stroke: '#ffffff',
      },
    }, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getNodeId(),
        type,
        position,
        data: {
          onChange: (id, data) => {
            setNodes((nds) =>
              nds.map((node) => {
                if (node.id === id) {
                  return { ...node, data: { ...node.data, ...data } };
                }
                return node;
              })
            );
          },
        },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const handleSubmit = async () => {
    try {
      const result = await submitPipeline(nodes, edges);

      // Create beautiful alert
      const message = `
Pipeline Analysis Complete!

Nodes: ${result.num_nodes}
Edges: ${result.num_edges}
Is Valid DAG: ${result.is_dag ? 'Yes ✓' : 'No ✗'}

${result.is_dag
  ? 'Your pipeline is a valid Directed Acyclic Graph!'
  : 'Warning: Your pipeline contains cycles or is not a valid DAG.'}
      `.trim();

      alert(message);
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  return (
    <div className="app">
      <ReactFlowProvider>
        <div className="pipeline-builder" ref={reactFlowWrapper}>
          <Toolbar onSubmit={handleSubmit} />
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            defaultEdgeOptions={defaultEdgeOptions}
            fitView
            attributionPosition="bottom-left"
          >
            <Background color="#9ca3af" gap={16} />
            <Controls />
            <MiniMap
              nodeColor={(node) => {
                const colors = {
                  input: '#10b981',
                  output: '#ef4444',
                  llm: '#8b5cf6',
                  text: '#3b82f6',
                  transform: '#14b8a6',
                  filter: '#f59e0b',
                  api: '#06b6d4',
                  conditional: '#ec4899',
                  database: '#a855f7',
                };
                return colors[node.type] || '#6366f1';
              }}
              maskColor="rgba(0, 0, 0, 0.1)"
            />
          </ReactFlow>
        </div>
      </ReactFlowProvider>
    </div>
  );
}

export default App;
