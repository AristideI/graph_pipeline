import { useState, useRef } from 'react';
import { Plus, Sun, Moon } from 'lucide-react';
import { Button } from '../components/button';
import { AddNodePopup } from '../components/popup';
import { useDarkMode } from '../hooks/useDarkMode';
import { usePipeline } from '../hooks/usePipeLine';

export const AppLayout = ({ toolbar, children }) => {
  const [showPopup, setShowPopup] = useState(false);
  const addNodeBtnRef = useRef(null);
  const [dark, toggleDark] = useDarkMode();
  const { submitPipeline, loading } = usePipeline();

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-white dark:bg-gray-950">
      {children}

      {/* Toolbar + dark mode toggle — top-left overlay */}
      <div className="absolute top-4 left-4 z-10 flex flex-col items-center gap-2">
        {toolbar}
        <button
          onClick={toggleDark}
          title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-300 hover:text-[#fe9800] dark:hover:text-[#fe9800] shadow-md transition-colors"
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Submit button — top-right */}
      <div className="absolute top-4 right-4 z-10">
        <Button onClick={submitPipeline} disabled={loading}>
          {loading ? 'Submitting…' : 'Submit'}
        </Button>
      </div>

      {/* Add Node button — bottom-left */}
      <div ref={addNodeBtnRef} className="absolute bottom-6 left-6 z-10">
        {showPopup && <AddNodePopup onClose={() => setShowPopup(false)} buttonRef={addNodeBtnRef} />}
        <Button icon={<Plus size={16} />} onClick={() => setShowPopup((v) => !v)}>
          Add Node
        </Button>
      </div>
    </main>
  );
};
