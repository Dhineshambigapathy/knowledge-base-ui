import React from 'react';
import { MoreVertical } from 'lucide-react';

const KnowledgeCard = ({ title, description, date }) => {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <button className="text-gray-400 hover:bg-gray-100 rounded-full p-1 transition-colors">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed min-h-[4rem]">
          {description}
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 font-medium tracking-wide">
          Created On: {date}
        </p>
      </div>
    </div>
  );
};

export default KnowledgeCard;
