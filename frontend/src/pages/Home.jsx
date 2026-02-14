import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
        <Link to="/" className="flex items-center gap-2">
          <Icon name="MessageCircle" className="w-6 h-6 text-white" />
          <span className="text-white font-semibold text-lg">LinkChat</span>
        </Link>
        <Link
          to="/create"
          className="px-4 py-2 rounded-lg bg-indigo-500/20 border border-indigo-400/30 text-white hover:bg-indigo-500/30 transition-all duration-300"
        >
          Create Room
        </Link>
      </div>
    </header>
  );
};

const Hero = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&h=1080&fit=crop&auto=format"
          alt="Abstract tech"
          className="w-full h-full object-cover scale-110 blur-sm"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/1920x1080/050506/eaeaea?text=Abstract+Tech';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <div className={`transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6">LinkChat</h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto">Instant chat rooms with a single link. No sign-ups, no hassle—just share and talk.</p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/create"
              className="px-8 py-4 rounded-2xl bg-indigo-500 text-white font-semibold shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Create a Room
            </Link>
            <Link
              to="#join"
              className="px-8 py-4 rounded-2xl bg-white/10 backdrop-blur border border-white/20 text-white font-semibold hover:bg-white/20 active:scale-95 transition-all duration-300"
            >
              Join a Room
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const CreateRoom = () => {
  const [creating, setCreating] = useState(false);
  const [roomUrl, setRoomUrl] = useState('');

  const handleCreate = async () => {
    setCreating(true);
    // TODO: connect API endpoint /api/rooms/create
    setTimeout(() => {
      const mockId = 'abc123xyz';
      const url = `${window.location.origin}/room/${mockId}`;
      setRoomUrl(url);
      setCreating(false);
    }, 800);
  };

  return (
    <section id="create" className="py-24 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Create a Room</h2>
          <p className="text-lg text-white/70 mb-10">One click and your room is ready to share.</p>
          <div className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-8 shadow-2xl">
            {roomUrl ? (
              <div className="space-y-4">
                <p className="text-white/80">Your room is ready:</p>
                <input
                  readOnly
                  value={roomUrl}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => navigator.clipboard.writeText(roomUrl)}
                    className="flex-1 px-4 py-3 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95 transition-all duration-300"
                  >
                    Copy Link
                  </button>
                  <Link
                    to={`/room/${roomUrl.split('/').pop()}`}
                    className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 active:scale-95 transition-all duration-300"
                  >
                    Go to Room
                  </Link>
                </div>
              </div>
            ) : (
              <button
                onClick={handleCreate}
                disabled={creating}
                className="px-8 py-4 rounded-2xl bg-indigo-500 text-white font-semibold shadow-lg hover:scale-105 active:scale-95 disabled:opacity-60 disabled:scale-100 transition-all duration-300"
              >
                {creating ? 'Creating...' : 'Generate Room'}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const JoinRoom = () => {
  const [link, setLink] = useState('');
  const [error, setError] = useState('');

  const handleJoin = () => {
    if (!link.trim()) {
      setError('Please enter a room link');
      return;
    }
    try {
      const url = new URL(link);
      const path = url.pathname;
      if (!path.startsWith('/room/')) {
        setError('Invalid room link format');
        return;
      }
      // TODO: connect API endpoint /api/rooms/validate
      window.location.href = path;
    } catch {
      setError('Invalid URL');
    }
  };

  return (
    <section id="join" className="py-24 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Join a Room</h2>
          <p className="text-lg text-white/70 mb-10">Paste the link you received and jump right in.</p>
          <div className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-8 shadow-2xl">
            <div className="space-y-4">
              <input
                type="url"
                placeholder="https://linkchat.app/room/abc123xyz"
                value={link}
                onChange={(e) => {
                  setLink(e.target.value);
                  setError('');
                }}
                className="w-full px-4 py-3 rounded-lg bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                onClick={handleJoin}
                className="w-full px-6 py-3 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-600 active:scale-95 transition-all duration-300"
              >
                Join Room
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      icon: 'PlusCircle',
      title: 'Create a Room',
      desc: 'Click “Create” and we’ll spin up a private chat room instantly.',
    },
    {
      icon: 'Link2',
      title: 'Share the Link',
      desc: 'Copy the unique link and send it to anyone you want to chat with.',
    },
    {
      icon: 'MessageCircle',
      title: 'Start Chatting',
      desc: 'Everyone who clicks the link joins the room—no accounts needed.',
    },
  ];

  return (
    <section className="py-24 bg-[#050506]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">Three simple steps to seamless conversations.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-8 text-center shadow-xl hover:scale-105 transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
                <Icon name={step.icon} className="w-8 h-8 text-indigo-300" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-white/70">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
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

export default function Home() {
  return (
    <div className="bg-[#050506] text-white">
      <Header />
      <main>
        <Hero />
        <CreateRoom />
        <JoinRoom />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}