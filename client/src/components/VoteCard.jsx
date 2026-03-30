import { Check } from 'lucide-react';

const VoteCard = ({ option, isSelected, onSelect, showResults, totalVotes }) => {
  const percentage =
    showResults && totalVotes > 0
      ? Math.round((option.voteCount / totalVotes) * 100)
      : 0;

  return (
    <button
      onClick={() => onSelect(option._id)}
      disabled={showResults}
      className={`relative w-full overflow-hidden rounded-xl border-2 p-4 text-left transition ${
        isSelected
          ? 'border-brand-500 bg-brand-50'
          : 'border-gray-100 bg-white hover:border-gray-200'
      } ${showResults ? 'cursor-default' : 'cursor-pointer'}`}
    >
      {/* Progress bar */}
      {showResults && (
        <div
          className="absolute inset-y-0 left-0 bg-brand-50 transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      )}

      <div className="relative flex items-center gap-3">
        {option.image && (
          <img
            src={option.image}
            alt={option.label}
            className="h-10 w-10 rounded-full object-cover"
          />
        )}
        <div className="flex-1">
          <span className="text-sm font-medium text-gray-800">
            {option.label}
          </span>
          {option.subtitle && (
            <p className="text-xs text-gray-500">{option.subtitle}</p>
          )}
        </div>
        {showResults && (
          <span className="text-sm font-semibold text-gray-700">
            {percentage}%
          </span>
        )}
        {isSelected && (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500">
            <Check className="h-4 w-4 text-white" />
          </div>
        )}
      </div>
    </button>
  );
};

export default VoteCard;
