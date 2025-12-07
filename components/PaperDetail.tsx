import React, { useState, useEffect } from 'react';
import { Paper } from '../types';

interface PaperDetailProps {
  paper: Paper | undefined;
  onUpdatePaper: (updatedPaper: Paper) => void;
}

const PaperDetail: React.FC<PaperDetailProps> = ({ paper, onUpdatePaper }) => {
  // Local state to avoid laggy inputs, synced with props
  const [lingerContent, setLingerContent] = useState('');
  const [partnerNotes, setPartnerNotes] = useState('');

  useEffect(() => {
    if (paper) {
      setLingerContent(paper.lingerContent || '');
      setPartnerNotes(paper.partnerNotes || '');
    }
  }, [paper]);

  if (!paper) {
    return (
      <div className="flex-1 bg-slate-50 flex items-center justify-center text-slate-400">
        <div className="text-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-16 mx-auto mb-4 text-slate-300">
             <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
            </svg>
            <p className="text-lg font-medium">Select a paper to view details</p>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    onUpdatePaper({
      ...paper,
      lingerContent,
      partnerNotes,
    });
  };

  const handleBlur = () => {
    handleSave();
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50">
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            
          {/* Metadata Section */}
          <header className="space-y-4 border-b border-slate-200 pb-6">
            <div className="flex gap-3 text-xs font-bold text-indigo-600 uppercase tracking-wider">
               <span className="bg-indigo-50 px-2 py-1 rounded-md border border-indigo-100">{paper.journal || 'Journal'}</span>
               {paper.publishDate && <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-md border border-slate-200">{paper.publishDate}</span>}
            </div>
            
            <h1 className="text-3xl font-bold text-slate-900 leading-tight">
              {paper.title || paper.fileName}
            </h1>
            
            <div className="text-slate-600 text-sm">
              <span className="font-semibold text-slate-800">Authors: </span>
              {paper.authors.length > 0 ? paper.authors.join(', ') : 'Unknown'}
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200">
               <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Abstract</h4>
               <p className="text-sm text-slate-700 leading-relaxed">
                 {paper.abstract || "No abstract available."}
               </p>
            </div>
          </header>

          {/* Linger Core Section */}
          <section>
            <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-rose-100 rounded-md text-rose-600">
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                    </svg>
                </div>
                <h2 className="text-lg font-bold text-slate-800">Linger - Core Essence</h2>
            </div>
            <div className="relative group">
                <textarea
                  value={lingerContent}
                  onChange={(e) => setLingerContent(e.target.value)}
                  onBlur={handleBlur}
                  placeholder="What is the one sentence that captures the soul of this paper? What lingers?"
                  className="w-full min-h-[100px] p-5 bg-white border border-rose-200 rounded-xl shadow-sm text-slate-800 focus:ring-2 focus:ring-rose-200 focus:border-rose-300 outline-none text-lg font-medium resize-none transition-all placeholder:text-slate-300"
                />
            </div>
          </section>

          {/* Partner Section */}
          <section className="flex-1 flex flex-col">
             <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 bg-amber-100 rounded-md text-amber-600">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                      <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 0 0 6 21.75a6.721 6.721 0 0 0 3.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9-9s-9 3.97-9 9c0 2.409 1.025 4.587 2.674 6.192.234.226.277.428.195.722a13.557 13.557 0 0 0-.58 1.657.497.497 0 0 0 .765.572Z" clipRule="evenodd" />
                    </svg>
                </div>
                <h2 className="text-lg font-bold text-slate-800">Partner - Inspiration & Comments</h2>
            </div>
            <div className="relative flex-1">
                <textarea
                  value={partnerNotes}
                  onChange={(e) => setPartnerNotes(e.target.value)}
                  onBlur={handleBlur}
                  placeholder="Annotate your thoughts, debate with the author, or note down inspirations..."
                  className="w-full min-h-[300px] p-5 bg-amber-50/50 border border-amber-200 rounded-xl shadow-sm text-slate-700 focus:ring-2 focus:ring-amber-200 focus:border-amber-300 outline-none resize-y transition-all placeholder:text-slate-400 font-mono text-sm leading-relaxed"
                />
                <div className="absolute top-2 right-2 opacity-50 text-[10px] text-amber-700 font-medium bg-amber-100 px-2 py-0.5 rounded-full pointer-events-none">
                    Markdown Supported
                </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default PaperDetail;
