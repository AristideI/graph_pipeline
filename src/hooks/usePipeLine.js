import { useState } from 'react';
import toast from 'react-hot-toast';
import { useStore } from '../store';
import { API } from '../api';

export const usePipeline = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);

  const [loading, setLoading] = useState(false);

  const submitPipeline = async () => {
    setLoading(true);
    try {
      const data = await API.pipelineService.parsePipeline({ nodes, edges });

      toast.success(
        `Nodes: ${data.num_nodes}  ·  Edges: ${data.num_edges}  ·  DAG: ${data.is_dag ? 'Yes ✓' : 'No ✗'}`,
        { duration: 5000 }
      );
    } catch (err) {
      const message = err?.response?.data?.detail ?? err.message ?? 'Something went wrong';
      toast.error(message, { duration: 5000 });
    } finally {
      setLoading(false);
    }
  };

  return { submitPipeline, loading };
};
