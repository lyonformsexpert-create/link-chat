import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => (
  <header className="sticky top-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/10">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex items-center justify-between h-16">
        <div className="text-white font-bold text-xl">ChatRooms</div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="/" className="text-white/80 hover:text-white transition-colors duration-300">Home</a>
        </nav>
      </div>
    </div>
  </header>
);

const GlassCard = ({ children, className = '' }) => (
  <div className={`bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-soft ${className}`}>
    {children}
  </div>
);

const ThemeCard = ({ theme, selected, onSelect }) => {
  const gradients = {
    chill: 'from-blue-400 to-cyan-300',
    party: 'from-pink-500 to-purple-500',
    work: 'from-gray-600 to-gray-800',
    gaming: 'from-green-400 to-emerald-500',
    secret: 'from-red-500 to-orange-500'
  };

  const icons = {
    chill: 'Wind',
    party: 'PartyPopper',
    work: 'Briefcase',
    gaming: 'Gamepad2',
    secret: 'EyeOff'
  };

  return (
    <div
      onClick={onSelect}
      className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105 ${
        selected ? 'ring-2 ring-[#5E6AD2] shadow-lg shadow-[#5E6AD2]/25' : ''
      }`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${gradients[theme.id]} rounded-2xl opacity-20`}></div>
      <div className="relative z-10 text-center">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
          <Icon name={icons[theme.id]} className="text-white" size={24} />
        </div>
        <h3 className="text-white font-semibold capitalize">{theme.id}</h3>
        <p className="text-white/60 text-sm mt-1">{theme.description}</p>
      </div>
    </div>
  );
};

export default function CreateRoom() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    theme: 'chill',
    maxParticipants: 25,
    selfDestruct: null,
    vanishMode: false,
    waitingRoom: false
  });

  const themes = [
    { id: 'chill', description: 'Relaxed vibes for casual chats' },
    { id: 'party', description: 'Energetic colors for celebrations' },
    { id: 'work', description: 'Professional setting for meetings' },
    { id: 'gaming', description: 'Gamer aesthetic for team play' },
    { id: 'secret', description: 'Mysterious theme for private talks' }
  ];

  const handleCreate = async () => {
    // TODO: connect API endpoint
    const roomId = Math.random().toString(36).substr(2, 9);
    navigate(`/room/${roomId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050506] via-[#0B0A0F] to-[#050506] text-white overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#5E6AD2]/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#8B5CF6]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-[#06B6D4]/20 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <Header />

      <main className="relative z-10 container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <section className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-[#5E6AD2] to-[#8B5CF6] bg-clip-text text-transparent">
              Create Your Room
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Design a space that matches your vibe. Choose themes, set limits, and customize every detail.
            </p>
          </section>

          <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
            {/* Theme Selection */}
            <section className="lg:col-span-2">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <Icon name="Palette" className="text-[#5E6AD2]" />
                Choose Your Theme
              </h2>
              <GlassCard className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {themes.map((t) => (
                    <ThemeCard
                      key={t.id}
                      theme={t}
                      selected={form.theme === t.id}
                      onSelect={() => setForm({ ...form, theme: t.id })}
                    />
                  ))}
                </div>
                <div className="mt-8 p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-300 opacity-80"></div>
                    <div className="flex-1">
                      <h4 className="font-semibold capitalize">{form.theme} Theme Preview</h4>
                      <p className="text-sm text-white/60">Your room will use this color palette and mood</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </section>

            {/* Room Settings */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <Icon name="Settings" className="text-[#8B5CF6]" />
                Room Settings
              </h2>
              <GlassCard className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Room Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="My Awesome Room"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#5E6AD2] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Max Participants: <span className="text-[#5E6AD2]">{form.maxParticipants}</span>
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    value={form.maxParticipants}
                    onChange={(e) => setForm({ ...form, maxParticipants: parseInt(e.target.value) })}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-xs text-white/50 mt-1">
                    <span>5</span>
                    <span>100</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Self-Destruct Timer</label>
                  <select
                    value={form.selfDestruct || ''}
                    onChange={(e) => setForm({ ...form, selfDestruct: e.target.value || null })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
                  >
                    <option value="">No timer</option>
                    <option value="1h">1 hour</option>
                    <option value="6h">6 hours</option>
                    <option value="24h">24 hours</option>
                    <option value="7d">7 days</option>
                  </select>
                </div>
              </GlassCard>
            </section>
          </div>

          {/* Customization Options */}
          <section className="mt-12">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <Icon name="SlidersHorizontal" className="text-[#06B6D4]" />
              Additional Options
            </h2>
            <GlassCard className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">Vanish Mode</h4>
                      <p className="text-sm text-white/60">Messages disappear after being read</p>
                    </div>
                    <button
                      onClick={() => setForm({ ...form, vanishMode: !form.vanishMode })}
                      className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                        form.vanishMode ? 'bg-[#5E6AD2]' : 'bg-white/20'
                      }`}
                    >
                      <div
                        className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                          form.vanishMode ? 'translate-x-6' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">Waiting Room</h4>
                      <p className="text-sm text-white/60">Approve participants before they join</p>
                    </div>
                    <button
                      onClick={() => setForm({ ...form, waitingRoom: !form.waitingRoom })}
                      className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                        form.waitingRoom ? 'bg-[#5E6AD2]' : 'bg-white/20'
                      }`}
                    >
                      <div
                        className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
                          form.waitingRoom ? 'translate-x-6' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e32df7?w=600&h=400&fit=crop&auto=format"
                    alt="Room creation illustration"
                    className="w-full h-48 object-cover rounded-xl opacity-80"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Room';
                    }}
                  />
                </div>
              </div>
            </GlassCard>
          </section>

          {/* Create Button */}
          <div className="mt-12 text-center">
            <button
              onClick={handleCreate}
              disabled={!form.name.trim()}
              className="px-12 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#8B5CF6] text-white rounded-2xl font-semibold text-lg hover:shadow-xl hover:shadow-[#5E6AD2]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none active:scale-95"
            >
              <div className="flex items-center gap-3">
                <Icon name="Sparkles" size={20} />
                Create Room
              </div>
            </button>
            <p className="text-sm text-white/50 mt-4">It only takes a few seconds to get started</p>
          </div>
        </div>
      </main>
    </div>
  );
}