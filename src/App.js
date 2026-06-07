import { Toaster } from 'react-hot-toast';
import { AppLayout } from './layout/appLayout';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';

function App() {
  return (
    <>
      <AppLayout toolbar={<PipelineToolbar />}>
        <PipelineUI />
      </AppLayout>
      <Toaster position="top-right" />
    </>
  );
}

export default App;
