import React from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, ChevronDown } from 'lucide-react';

const Pagination = () => {
  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white py-3 px-6 text-sm text-gray-600 w-full mt-auto">
      <div>
        <span className="font-medium text-gray-900">6</span> rows
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-medium">Rows per page</span>
          <button className="flex items-center gap-2 rounded border border-gray-200 px-2 py-1 bg-white hover:bg-gray-50 focus:outline-none focus:ring-1 focus:ring-primary font-medium">
            6
            <ChevronDown className="h-3 w-3 text-gray-400" />
          </button>
        </div>

        <div className="h-4 w-px bg-gray-300"></div>

        <div className="flex items-center gap-2 font-medium">
          <span>page 1 of 1</span>
        </div>

        <div className="flex items-center gap-1">
          <button className="rounded border border-gray-200 p-1 text-gray-400 hover:bg-gray-50 disabled:opacity-50">
            <ChevronsLeft className="h-4 w-4" />
          </button>
          <button className="rounded border border-gray-200 p-1 text-gray-400 hover:bg-gray-50 disabled:opacity-50">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button className="rounded border border-gray-200 p-1 text-gray-400 hover:bg-gray-50 disabled:opacity-50">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button className="rounded border border-gray-200 p-1 text-gray-400 hover:bg-gray-50 disabled:opacity-50">
            <ChevronsRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
