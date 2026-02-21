// submit.js - Submit pipeline to backend for analysis
import axios from 'axios';

const BACKEND_URL = 'http://localhost:8000';

export const submitPipeline = async (nodes, edges) => {
  try {
    const response = await axios.post(`${BACKEND_URL}/pipelines/parse`, {
      nodes,
      edges,
    });

    return response.data;
  } catch (error) {
    console.error('Error submitting pipeline:', error);
    throw new Error(
      error.response?.data?.detail || 'Failed to submit pipeline to backend'
    );
  }
};
