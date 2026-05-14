import { MessageSquare, ThumbsUp, Edit3, RotateCcw } from 'lucide-react';

export const FeedbackPreview = () => {
  return (
    <div className="bg-gray-900 text-gray-300 p-6 rounded-xl font-sans text-sm border border-gray-800" id="feedback-preview">
      <div className="border-t border-gray-700 pt-4 mt-4">
        <div className="flex items-center gap-2 text-white mb-4">
          <RotateCcw size={16} className="text-orange-500" />
          <span className="uppercase tracking-widest text-xs font-bold">FEEDBACK LOOP</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-6">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 rounded-md border border-gray-700 hover:bg-gray-700 transition-colors">
            <ThumbsUp size={14} />
            <span>Good</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 rounded-md border border-gray-700 hover:bg-gray-700 transition-colors">
            <Edit3 size={14} />
            <span>Needs Edits</span>
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 rounded-md border border-gray-700 hover:bg-gray-700 transition-colors">
            <RotateCcw size={14} />
            <span>Redo</span>
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-gray-500 italic mb-2">Quick actions:</p>
          {[
            'Make it more concise',
            'Add an executive summary',
            'Export as table',
            'Switch agent to Ravi'
          ].map((action, i) => (
            <div key={i} className="flex items-center gap-2 text-orange-500 hover:underline cursor-pointer">
              <span>•</span>
              <span>"{action}"</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
