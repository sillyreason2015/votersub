import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPolls } from '../services/pollService';
import PollCard from '../components/PollCard';
import { Plus } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPolls();
        setPolls(data);
      } catch (err) {
        // error silenced
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leaderboard</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {user
              ? `Welcome back, ${user.displayName}`
              : 'Browse all active polls'}
          </p>
        </div>
      </div>

      {polls.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-gray-200 py-20 text-center dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400">No polls yet. Check back soon!</p>
        </div>
      ) : (
        <div className="space-y-12">
          {polls.map((poll) => (
            <div key={poll._id}>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {poll.title}
                </h2>
                <Link
                  to={`/results/${poll._id}`}
                  className="text-sm font-medium text-accent-600 hover:text-accent-700 dark:text-accent-400"
                >
                  View Results
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {poll.options.map((option) => (
                  <PollCard
                    key={option._id}
                    option={option}
                    pollId={poll._id}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
