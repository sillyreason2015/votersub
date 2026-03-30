import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getResults } from '../services/voteService';

const Results = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getResults(id);
        setData(res);
      } catch (err) {
        // error silenced
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-gray-500">Results not available.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-gray-900">{data.title}</h1>
      <p className="mt-1 text-sm text-gray-500">
        {data.totalVotes} total votes
      </p>

      <div className="mt-8 space-y-4">
        {data.results
          .sort((a, b) => b.voteCount - a.voteCount)
          .map((opt, idx) => (
            <div
              key={opt.id}
              className="overflow-hidden rounded-xl border border-gray-100 bg-white"
            >
              <div className="flex items-center gap-4 p-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-600">
                  {idx + 1}
                </span>
                {opt.image && (
                  <img
                    src={opt.image}
                    alt={opt.label}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                )}
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">
                    {opt.label}
                  </p>
                  {opt.subtitle && (
                    <p className="text-xs text-gray-500">{opt.subtitle}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">
                    {opt.percentage}%
                  </p>
                  <p className="text-xs text-gray-500">
                    {opt.voteCount} votes
                  </p>
                </div>
              </div>
              <div className="h-1 bg-gray-100">
                <div
                  className="h-full bg-brand-500 transition-all duration-500"
                  style={{ width: `${opt.percentage}%` }}
                />
              </div>
            </div>
          ))}
      </div>

      <div className="mt-8 text-center">
        <Link to="/dashboard" className="btn-outline">
          Back to Leaderboard
        </Link>
      </div>
    </div>
  );
};

export default Results;
