import instance from '../instance';

export const pipelineService = {
  async parsePipeline({ nodes, edges }) {
    const response = await instance.post('/pipelines/parse', { nodes, edges });
    return response.data;
  },
};
