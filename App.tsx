import React, { useState, useEffect, useCallback } from 'react';
import PartitionSidebar from './components/PartitionSidebar';
import PaperList from './components/PaperList';
import PaperDetail from './components/PaperDetail';
import { Paper, Partition } from './types';
import { extractPaperMetadata } from './services/geminiService';

const DEFAULT_PARTITIONS: Partition[] = [
  { id: 'all', name: 'All Papers' },
  { id: 'uncategorized', name: 'Uncategorized' },
  { id: 'reading', name: 'To Read' },
];

const App: React.FC = () => {
  // State
  const [partitions, setPartitions] = useState<Partition[]>(() => {
    const saved = localStorage.getItem('ls_partitions');
    return saved ? JSON.parse(saved) : DEFAULT_PARTITIONS;
  });

  const [papers, setPapers] = useState<Paper[]>(() => {
    const saved = localStorage.getItem('ls_papers');
    return saved ? JSON.parse(saved) : [];
  });

  const [activePartitionId, setActivePartitionId] = useState<string>('all');
  const [activePaperId, setActivePaperId] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('ls_partitions', JSON.stringify(partitions));
  }, [partitions]);

  useEffect(() => {
    localStorage.setItem('ls_papers', JSON.stringify(papers));
  }, [papers]);

  // Derived State
  const filteredPapers = papers.filter(p => {
    if (activePartitionId === 'all') return true;
    return p.partitionId === activePartitionId;
  }).sort((a, b) => b.dateAdded - a.dateAdded);

  const activePaper = papers.find(p => p.id === activePaperId);

  // Handlers
  const handleAddPartition = (name: string) => {
    const newPartition: Partition = {
      id: Date.now().toString(),
      name,
    };
    setPartitions([...partitions, newPartition]);
  };

  const handleDeletePartition = (id: string) => {
    setPartitions(partitions.filter(p => p.id !== id));
    // Move papers to uncategorized
    setPapers(papers.map(p => p.partitionId === id ? { ...p, partitionId: 'uncategorized' } : p));
    if (activePartitionId === id) setActivePartitionId('all');
  };

  const handleUpdatePaper = (updatedPaper: Paper) => {
    setPapers(papers.map(p => p.id === updatedPaper.id ? updatedPaper : p));
  };

  const handleUpload = async (files: FileList) => {
    setIsUploading(true);
    
    // Create temporary paper entries
    const newPapers: Paper[] = Array.from(files).map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      partitionId: activePartitionId === 'all' ? 'uncategorized' : activePartitionId,
      title: file.name, // Temporary
      authors: [],
      journal: '',
      abstract: 'Processing metadata with Gemini AI...',
      lingerContent: '',
      partnerNotes: '',
      fileName: file.name,
      dateAdded: Date.now(),
      isProcessing: true,
    }));

    setPapers(prev => [...newPapers, ...prev]);

    // Process with AI one by one (or Promise.all for parallelism, but limit concurrency ideally)
    // We'll do a simple loop here
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const paperId = newPapers[i].id;
        
        try {
            const metadata = await extractPaperMetadata(file);
            
            setPapers(currentPapers => currentPapers.map(p => {
                if (p.id === paperId) {
                    return {
                        ...p,
                        isProcessing: false,
                        title: metadata.title || p.fileName,
                        authors: metadata.authors || [],
                        journal: metadata.journal || '',
                        abstract: metadata.abstract || '',
                        publishDate: metadata.publishDate
                    };
                }
                return p;
            }));
        } catch (error) {
            console.error(`Failed to process ${file.name}`, error);
            setPapers(currentPapers => currentPapers.map(p => {
                if (p.id === paperId) {
                    return {
                        ...p,
                        isProcessing: false,
                        abstract: 'Failed to extract metadata automatically. You can edit this manually.',
                        title: `(Error) ${p.fileName}`
                    };
                }
                return p;
            }));
        }
    }

    setIsUploading(false);
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      <PartitionSidebar 
        partitions={partitions}
        activePartitionId={activePartitionId}
        onSelectPartition={setActivePartitionId}
        onAddPartition={handleAddPartition}
        onDeletePartition={handleDeletePartition}
      />
      
      <PaperList 
        papers={filteredPapers}
        activePaperId={activePaperId}
        onSelectPaper={setActivePaperId}
        onUpload={handleUpload}
        isUploading={isUploading}
      />
      
      <PaperDetail 
        paper={activePaper}
        onUpdatePaper={handleUpdatePaper}
      />
    </div>
  );
};

export default App;
