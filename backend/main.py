# main.py - FastAPI backend with DAG validation
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from collections import defaultdict, deque

app = FastAPI(title="VectorShift Pipeline API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000", "http://127.0.0.1:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Node(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]


class Edge(BaseModel):
    id: str = None
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None


class PipelineRequest(BaseModel):
    nodes: List[Node]
    edges: List[Edge]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag(nodes: List[Node], edges: List[Edge]) -> bool:
    """
    Check if the graph formed by nodes and edges is a Directed Acyclic Graph (DAG).

    Uses Kahn's algorithm for topological sorting:
    - If we can process all nodes, it's a DAG
    - If we can't (cycle exists), it's not a DAG
    """
    if not nodes:
        return True

    # Build adjacency list and in-degree map
    graph = defaultdict(list)
    in_degree = defaultdict(int)

    # Initialize all nodes with 0 in-degree
    node_ids = {node.id for node in nodes}
    for node_id in node_ids:
        in_degree[node_id] = 0

    # Build graph from edges
    for edge in edges:
        if edge.source in node_ids and edge.target in node_ids:
            graph[edge.source].append(edge.target)
            in_degree[edge.target] += 1

    # Find all nodes with in-degree 0
    queue = deque([node_id for node_id in node_ids if in_degree[node_id] == 0])
    processed_count = 0

    # Process nodes with in-degree 0
    while queue:
        current = queue.popleft()
        processed_count += 1

        # Reduce in-degree for neighbors
        for neighbor in graph[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If we processed all nodes, it's a DAG
    return processed_count == len(node_ids)


@app.get("/")
async def root():
    return {
        "message": "VectorShift Pipeline API",
        "version": "1.0.0",
        "endpoints": {
            "/pipelines/parse": "POST - Analyze pipeline structure"
        }
    }


@app.post("/pipelines/parse", response_model=PipelineResponse)
async def parse_pipeline(pipeline: PipelineRequest):
    """
    Parse pipeline and return:
    - Number of nodes
    - Number of edges
    - Whether the pipeline is a DAG
    """
    try:
        num_nodes = len(pipeline.nodes)
        num_edges = len(pipeline.edges)
        is_valid_dag = is_dag(pipeline.nodes, pipeline.edges)

        return PipelineResponse(
            num_nodes=num_nodes,
            num_edges=num_edges,
            is_dag=is_valid_dag
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
