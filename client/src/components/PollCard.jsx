import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const formatVotes = (count) => {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return count.toString();
};

const PollCard = ({ option, pollId }) => {
  return (
    <div className="group rounded-2xl bg-white shadow-sm transition hover:shadow-md dark:bg-[#1a1a1a]">
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-2xl bg-gray-100 dark:bg-gray-800">
        {option.image ? (
          <img
            src={option.image}
            alt={option.label}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-100 to-accent-100">
            <span className="text-4xl font-bold text-brand-300">
              {option.label?.[0]?.toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{option.label}</h3>
        {option.subtitle && (
          <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{option.subtitle}</p>
        )}
        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-brand-500">
            {formatVotes(option.voteCount)} Votes
          </span>
          <Link
            to={`/poll/${pollId}`}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition hover:border-brand-400 hover:text-brand-500 dark:border-gray-700"
          >
            <Plus className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PollCard;
