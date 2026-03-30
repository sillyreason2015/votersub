import { useAuth } from '../context/AuthContext';



const Home = () => {
  const { login } = useAuth();

  return (
    <main className="bg-[#0b0a1a] text-white min-h-screen">
      {/* ─── Hero Section ─── */}
      <section className="relative w-full px-4 pt-8 pb-4 md:pt-16 md:pb-8 bg-gradient-to-b from-[#0b0a1a] to-[#18122b]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-16">

          {/* Left: Headline and Actions */}
          <div className="flex-1 flex flex-col items-start justify-center">
            <span className="mb-4 px-4 py-1.5 rounded-full bg-pink-700/20 text-pink-300 text-xs font-semibold uppercase tracking-widest">
              Live Audience Voting Active
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              YOU DECIDE <span className="block text-lime-200 italic">THE MIC</span>
            </h1>
            <p className="mt-4 text-base md:text-lg text-gray-300 max-w-md">
              The world's first audience-driven podcast where your vote determines who takes the hot seat next. Total control, zero filters.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button className="bg-lime-300 hover:bg-lime-200 text-gray-900 font-bold px-8 py-3 rounded-full shadow transition">
                START VOTING
              </button>
              <button className="bg-[#231942] hover:bg-[#372e5f] text-white font-semibold px-8 py-3 rounded-full transition">
                WATCH TEASER
              </button>
            </div>
          </div>

          {/* Right: Current Session Card */}
          <div className="flex-1 flex justify-center md:justify-end w-full">
            <div className="relative bg-[#18122b] rounded-3xl shadow-lg p-0 overflow-hidden w-full max-w-xs">
              <img
                src="https://images.unsplash.com/photo-1593697821252-0c9137d9fc45?w=800&q=80"
                alt="Podcast Studio"
                className="w-full h-48 object-cover rounded-3xl"
              />
              <span className="absolute top-4 right-4 bg-lime-200 text-gray-900 font-bold px-4 py-2 rounded-full text-sm shadow">
                EP. 42
              </span>
              <div className="absolute bottom-4 left-4">
                <span className="text-xs text-cyan-300 font-semibold">CURRENT SESSION</span>
                <div className="text-white text-lg font-bold leading-tight">The Tech Frontier</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── Cast Your Vote Section ─── */}
      <section className="w-full px-4 py-12 bg-[#18122b]">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-2 text-center">
            CAST YOUR <span className="text-cyan-300">VOTE</span>
          </h2>
          <p className="text-gray-400 text-center mb-8 text-sm max-w-lg">
            Authenticate your identity via your preferred platform to ensure one person, one voice.
          </p>
          <div className="flex flex-col md:flex-row gap-6 w-full">

            {/* Instagram */}
            <button
              onClick={() => login('instagram')}
              className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-pink-700 via-pink-500 to-orange-400 rounded-2xl p-6 shadow-lg hover:scale-105 transition"
            >
              <span className="mb-2 text-3xl">📸</span>
              <span className="font-bold text-lg text-white">Instagram</span>
              <span className="text-xs text-pink-100 mt-1">CONNECT &amp; VOTE</span>
            </button>

            {/* Twitter/X */}
            <button
              onClick={() => login('twitter')}
              className="flex-1 flex flex-col items-center justify-center bg-[#18122b] border-2 border-cyan-400 rounded-2xl p-6 shadow-lg hover:scale-105 transition"
            >
              <span className="mb-2 text-3xl">🔊</span>
              <span className="font-bold text-lg text-cyan-300">X (Twitter)</span>
              <span className="text-xs text-cyan-100 mt-1">POST TO VOTE</span>
            </button>

            {/* Microsoft */}
            <button
              onClick={() => login('microsoft')}
              className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-yellow-200 via-lime-200 to-lime-400 rounded-2xl p-6 shadow-lg hover:scale-105 transition"
            >
              <span className="mb-2 text-3xl">📧</span>
              <span className="font-bold text-lg text-gray-900">Microsoft</span>
              <span className="text-xs text-gray-700 mt-1">OUTLOOK AUTH</span>
            </button>

          </div>
        </div>
      </section>

      {/* ─── Stats & About Section ─── */}
      <section className="w-full px-4 py-12 bg-[#0b0a1a]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

          {/* Left: Host image */}
          <div className="flex flex-col items-center">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="Host"
              className="w-32 h-32 rounded-2xl object-cover mb-4"
            />
            <div className="bg-lime-200 text-gray-900 font-bold px-6 py-2 rounded-xl text-lg shadow">
              1.2M<br />
              <span className="text-xs font-normal">TOTAL VOTES</span>
            </div>
          </div>

          {/* Center: Guest contenders & studio */}
          <div className="flex flex-col items-center gap-4">
            <div className="bg-cyan-300 text-gray-900 font-bold px-6 py-2 rounded-xl text-lg shadow w-fit">
              48<br />
              <span className="text-xs font-normal">GUEST CONTENDERS</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80"
              alt="Studio"
              className="w-32 h-32 rounded-2xl object-cover"
            />
          </div>

          {/* Right: About text */}
          <div className="flex flex-col gap-4">
            <span className="uppercase text-xs text-pink-400 tracking-widest font-semibold">
              About the Podcast
            </span>
            <h3 className="text-2xl font-bold leading-tight">
              THE PULSE OF THE <span className="italic underline decoration-cyan-300">PEOPLE.</span>
            </h3>
            <p className="text-gray-300 text-sm">
              We've stripped away the gatekeepers. At Votely, we don't pick our guests—you do. Every week, three candidates face off in a public poll. The winner gets an hour of unfiltered conversation, the losers go back to the drawing board.
            </p>
            <ul className="text-sm text-cyan-200 space-y-1 mt-2">
              <li>
                <b>Radical Transparency</b><br />
                <span className="text-cyan-100">Live blockchain-verified voting results updated in real-time.</span>
              </li>
              <li>
                <b>Interactive Dialogue</b><br />
                <span className="text-cyan-100">Submit your questions during the live broadcast and vote on the best ones.</span>
              </li>
            </ul>
            <a href="#" className="text-cyan-300 font-bold mt-2 flex items-center gap-1 hover:underline">
              LEARN OUR STORY <span className="text-xl">→</span>
            </a>
          </div>

        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="w-full px-4 py-8 bg-[#18122b] border-t border-[#231942] mt-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-extrabold text-lime-200 text-lg tracking-widest mb-1">Votely.</span>
            <span className="text-xs text-gray-400">© 2024 VOTELY. THE PULSE OF THE PEOPLE.</span>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-gray-400">
            <a href="#" className="hover:text-lime-200">PRIVACY POLICY</a>
            <a href="#" className="hover:text-lime-200">TERMS OF SERVICE</a>
            <a href="#" className="hover:text-lime-200">PRESS KIT</a>
            <a href="#" className="hover:text-lime-200">CONTACT</a>
          </div>
          <div className="flex gap-3">
            <a href="#" className="text-cyan-300 hover:text-lime-200 text-xl">&#x1F517;</a>
            <a href="#" className="text-cyan-300 hover:text-lime-200 text-xl">&#x1F426;</a>
          </div>
        </div>
      </footer>

    </main>
  );
};

export default Home;