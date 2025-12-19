import { useState } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';
import { parseFile } from '../lib/file-parser';
import { supabase, Dataset } from '../lib/supabase';

interface DatasetUploadProps {
  onDatasetUploaded: (dataset: Dataset) => void;
}

export default function DatasetUpload({ onDatasetUploaded }: DatasetUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File) => {
    setIsUploading(true);
    setError(null);

    try {
      const parsed = await parseFile(file);

      const { data, error: dbError } = await supabase
        .from('datasets')
        .insert({
          name: file.name,
          rows: parsed.rows,
          columns: parsed.columns.length,
          column_names: parsed.columns,
          data: parsed.data,
        })
        .select()
        .maybeSingle();

      if (dbError) throw dbError;
      if (!data) throw new Error('Failed to save dataset');

      onDatasetUploaded(data as Dataset);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload file');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 rounded-lg p-6 text-white shadow-lg">
        <h2 className="text-2xl font-bold mb-2 flex items-center">
          <Upload className="w-7 h-7 mr-3" />
          Upload Your Dataset
        </h2>
        <p className="text-blue-100 dark:text-blue-200">Upload a CSV or Excel file to begin building your ML pipeline</p>
      </div>

      <div
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 transform ${
          dragActive
            ? 'border-blue-500 dark:border-blue-400 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 scale-105 shadow-lg'
            : 'border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 hover:shadow-md'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept=".csv,.xlsx,.xls"
          onChange={handleFileInput}
          disabled={isUploading}
        />

        <label
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center"
        >
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all ${
            dragActive ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-slate-100 dark:bg-slate-700'
          }`}>
            <Upload className={`w-8 h-8 ${dragActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'}`} />
          </div>
          <span className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2">
            {isUploading ? 'Uploading...' : 'Drop your file here or click to browse'}
          </span>
          <span className="text-sm text-slate-500 dark:text-slate-400">
            Supported formats: CSV, XLSX, XLS
          </span>
        </label>
      </div>

      {error && (
        <div className="flex items-start space-x-3 p-4 bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-lg animate-shake">
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-800 dark:text-red-300">Upload Failed</h3>
            <p className="text-sm text-red-700 dark:text-red-400 mt-1">{error}</p>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-blue-900/20 border-2 border-slate-200 dark:border-slate-700 rounded-xl p-5">
        <div className="flex items-start space-x-3">
          <FileText className="w-5 h-5 text-slate-600 dark:text-slate-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-slate-700 dark:text-slate-300">
            <p className="font-medium mb-1">Requirements:</p>
            <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
              <li>Dataset must contain numeric features for training</li>
              <li>Target column should contain binary values (0/1) for classification</li>
              <li>Missing values will be handled automatically</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
