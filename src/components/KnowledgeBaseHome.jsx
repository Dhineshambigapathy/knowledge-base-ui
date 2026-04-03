import React, { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import KnowledgeCard from './KnowledgeCard';
import Pagination from './Pagination';
import CreateModal from './CreateModal';

const sampleData = [
  {
    id: 1,
    title: 'Test',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    date: '14/07/2025'
  },
  {
    id: 2,
    title: 'Test',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    date: '14/07/2025'
  },
  {
    id: 3,
    title: 'Test',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    date: '14/07/2025'
  },
  {
    id: 4,
    title: 'Test',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    date: '14/07/2025'
  },
  {
    id: 5,
    title: 'Test',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    date: '14/07/2025'
  },
  {
    id: 6,
    title: 'Test',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy',
    date: '14/07/2025'
  }
];

const KnowledgeBaseHome = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-8 py-8">
        {/* Header Section */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">
            Knowledge Base
          </h1>
          <div className="flex gap-4 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="w-64 rounded-md border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-900 shadow-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
            >
              <Plus className="h-4 w-4" />
              Create New
            </button>
          </div>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sampleData.map((item) => (
            <KnowledgeCard
              key={item.id}
              title={item.title}
              description={item.description}
              date={item.date}
            />
          ))}
        </div>
      </div>

      <Pagination />
      <CreateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default KnowledgeBaseHome;
