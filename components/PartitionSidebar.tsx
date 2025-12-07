import React, { useState } from 'react';
import { Partition } from '../types';

interface SidebarProps {
  partitions: Partition[];
  activePartitionId: string;
  onSelectPartition: (id: string) => void;
  onAddPartition: (name: string) => void;
  onDeletePartition: (id: string) => void;
}

const PartitionSidebar: React.FC<SidebarProps> = ({
  partitions,
  activePartitionId,
  onSelectPartition,
  onAddPartition,
  onDeletePartition,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newPartitionName, setNewPartitionName] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPartitionName.trim()) {
      onAddPartition(newPartitionName.trim());
      setNewPartitionName('');
      setIsAdding(false);
    }
  };

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full border-r border-slate-800 flex-shrink-0 transition-all duration-300">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-indigo-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
          </svg>
          Linger Scholar
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Partitions
        </div>
        
        <ul className="space-y-1">
          {partitions.map((partition) => (
            <li key={partition.id}>
              <div
                onClick={() => onSelectPartition(partition.id)}
                className={`group flex items-center justify-between px-3 py-2 mx-2 rounded-md cursor-pointer text-sm font-medium transition-colors ${
                  activePartitionId === partition.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center truncate">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-4 mr-2 ${activePartitionId === partition.id ? 'text-indigo-200' : 'text-slate-500'}`}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                    </svg>
                    <span className="truncate">{partition.name}</span>
                </div>
                
                {partition.id !== 'all' && partition.id !== 'uncategorized' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if(window.confirm(`Delete "${partition.name}" and move papers to Uncategorized?`)) {
                        onDeletePartition(partition.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 hover:text-red-400 rounded transition-all"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>

        {isAdding ? (
          <form onSubmit={handleAddSubmit} className="mx-4 mt-4">
            <input
              type="text"
              autoFocus
              className="w-full bg-slate-800 text-white text-sm rounded px-2 py-1 outline-none border border-indigo-500"
              placeholder="Partition name..."
              value={newPartitionName}
              onChange={(e) => setNewPartitionName(e.target.value)}
              onBlur={() => !newPartitionName && setIsAdding(false)}
            />
          </form>
        ) : (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 mx-4 mt-4 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Partition
          </button>
        )}
      </div>
      
      <div className="p-4 border-t border-slate-800 text-xs text-slate-500">
        <p>© 2024 Linger Scholar</p>
      </div>
    </div>
  );
};

export default PartitionSidebar;
