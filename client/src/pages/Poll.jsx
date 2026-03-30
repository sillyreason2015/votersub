import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPoll } from '../services/pollService';
import { castVote } from '../services/voteService';
import VoteCard from '../components/VoteCard';

const Poll = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [poll, setPoll] = useState(null);
  const [selected, setSelected] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPoll(id);
        setPoll(data);
      } catch (err) {
        setError('Poll not found');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const handleVote = async () => {
    if (!user) return navigate('/login');
    if (!selected || submitting) return;

    setSubmitting(true);
    try {
      const result = await castVote(id, selected);
      setPoll(result.poll);
      setHasVoted(true);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to cast vote';
      if (msg.includes('already voted')) {
        setHasVoted(true);
      }
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
      </div>
    );
  }

  if (error && !poll) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-gray-500">{error}</p>
      </div>
    );
  }

  const totalVotes = poll.options.reduce((s, o) => s + o.voteCount, 0);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-gray-900">{poll.title}</h1>
      {poll.description && (
        <p className="mt-2 text-gray-500">{poll.description}</p>
      )}
      <p className="mt-1 text-sm text-gray-400">{totalVotes} total votes</p>

      <div className="mt-8 space-y-3">
        {poll.options.map((option) => (
          <VoteCard
            key={option._id}
            option={option}
            isSelected={selected === option._id}
            onSelect={setSelected}
            showResults={hasVoted}
            totalVotes={totalVotes}
          />
        ))}
      </div>

      {!hasVoted && (
        <button
          onClick={handleVote}
          disabled={!selected || submitting}
          className="btn-primary mt-6 w-full disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : 'Cast Vote'}
        </button>
      )}

      {hasVoted && (
        <div className="mt-6 rounded-xl bg-brand-50 p-4 text-center text-sm font-medium text-brand-700">
          Your vote has been recorded! Thank you for participating.
        </div>
      )}

      {error && !hasVoted && (
        <p className="mt-4 text-center text-sm text-red-500">{error}</p>
      )}
    </div>
  );
};

export default Poll;
