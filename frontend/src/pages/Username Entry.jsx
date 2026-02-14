import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handle);
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <Icon name="MessageCircle" className="w-6 h-6 text-white" />
          <span className="text-white font-semibold text-lg">LinkChat</span>
        </a>
        <a
          href="/create"
          className="px-4 py-2 rounded-lg bg-indigo-500/20 border border-indigo-400/30 text-white hover:bg-indigo-500/30 transition-all duration-300"
        >
          Create Room
        </a>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-black/50 border-t border-white/10 py-8">
    <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Icon name="MessageCircle" className="w-5 h-5 text-white/60" />
        <span className="text-white/60">LinkChat</span>
      </div>
      <p className="text-white/60 text-sm">© {new Date().getFullYear()} LinkChat</p>
    </div>
  </footer>
);

export default function UsernameEntry() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // TODO: connect API endpoint /api/rooms/:roomId/info
  const roomName = `Room ${roomId.slice(-6)}`;

  const handleJoin = async () => {
    const trimmed = username.trim();
    if (trimmed.length < 3 || trimmed.length > 20) {
      setError('Username must be 3–20 characters');
      return;
    }
    setError('');
    setLoading(true);

    // TODO: connect API endpoint /api/rooms/:roomId/join
    setTimeout(() => {
      const taken = ['admin', 'test', 'user'];
      if (taken.includes(trimmed.toLowerCase())) {
        setError('Username is already taken in this room');
        setLoading(false);
        return;
      }
      localStorage.setItem('username', trimmed);
      navigate(`/room/${roomId}`);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <div className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
                <Icon name="User" className="w-8 h-8 text-indigo-300" />
              </div>
              <h1 className="text-3xl font-bold text-white">Join Room</h1>
              <p className="text-white/70 mt-2">You're about to enter <span className="font-semibold text-indigo-300">{roomName}</span></p>
            </div>

            <div className="space-y-4">
              <label className="block text-white/80 text-sm">Choose a username</label>
              <input
                type="text"
                placeholder="Your nickname"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                className="w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                onClick={handleJoin}
                disabled={loading}
                className="w-full px-6 py-3 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 active:scale-95 disabled:opacity-60 disabled:scale-100 transition-all duration-300 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Icon name="Loader" className="w-5 h-5 animate-spin" />
                    Joining...
                  </>
                ) : (
                  <>
                    <Icon name="LogIn" className="w-5 h-5" />
                    Join Room
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 text-center">
              <a
                href="/"
                className="text-white/60 hover:text-white transition-colors duration-300 inline-flex items-center gap-2"
              >
                <Icon name="ArrowLeft" className="w-4 h-4" />
                Back to home
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}