
import React, { useState, useCallback } from 'react';
import { Upload, FileJson, Printer, Github } from 'lucide-react';
import { parseNotebook } from './utils/parser';
import NotebookRenderer from './components/NotebookRenderer';

function App() {
  const [cells, setCells] = useState(null);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = async (file) => {
    if (!file) return;

    // Check extension
    if (!file.name.endsWith('.ipynb')) {
      setError('Please upload a valid .ipynb file');
      return;
    }

    try {
      setFileName(file.name);
      setError(null);
      const text = await file.text();
      const parsedCells = parseNotebook(text);
      setCells(parsedCells);
    } catch (err) {
      setError('Failed to parse notebook file.');
      console.error(err);
    }
  };

  const onDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header - Hidden when printing */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 no-print">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 text-white p-1 rounded">
              <FileJson size={24} />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Jupyter2PDF
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {cells && (
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-md hover:bg-slate-800 transition-colors"
              >
                <Printer size={18} />
                <span>Save as PDF</span>
              </button>
            )}
            <a
              href="https://github.com/freeshabh/jupyter-to-pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-900"
            >
              <Github size={24} />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {!cells ? (
          /* Upload State */
          <div className="max-w-2xl mx-auto mt-20">
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              className={`
                border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer
                ${isDragging
                  ? 'border-orange-500 bg-orange-50 scale-105'
                  : 'border-slate-300 bg-white hover:border-slate-400'
                }
              `}
            >
              <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Upload className="text-slate-500" size={32} />
              </div>
              <h2 className="text-2xl font-semibold mb-2">Upload your Notebook</h2>
              <p className="text-slate-500 mb-8">Drag and drop your .ipynb file here, or click to browse</p>

              <label className="inline-block">
                <input
                  type="file"
                  accept=".ipynb"
                  onChange={(e) => handleFileUpload(e.target.files[0])}
                  className="hidden"
                />
                <span className="bg-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-700 transition cursor-pointer">
                  Browse Files
                </span>
              </label>

              {error && (
                <div className="mt-6 text-red-500 bg-red-50 p-3 rounded-lg border border-red-100">
                  {error}
                </div>
              )}
            </div>

            <div className="mt-8 text-center text-sm text-slate-400">
              <p>Client-side rendering. Your data never leaves your browser.</p>
            </div>
          </div>
        ) : (
          /* Rendered State */
          <div>
            <div className="mb-6 flex justify-between items-center no-print">
              <h2 className="text-2xl font-bold truncate text-slate-700">{fileName}</h2>
              <button
                onClick={() => setCells(null)}
                className="text-sm text-slate-500 hover:text-orange-600 underline"
              >
                Upload another
              </button>
            </div>

            <div className="print:m-0 print:p-0">
              <NotebookRenderer cells={cells} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
