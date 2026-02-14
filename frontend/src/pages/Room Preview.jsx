import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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

const ParticipantBubble = ({ name, avatar }) => (
  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/10">
    <img
      src={avatar}
      alt={name}
      className="w-8 h-8 rounded-full object-cover"
      onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/32x32/5E6AD2/FFFFFF?text=U'; }}
    />
    <span className="text-white text-sm">{name}</span>
  </div>
);

export default function RoomPreview() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data - TODO: connect API endpoint
  useEffect(() => {
    setTimeout(() => {
      setRoom({
        id: roomId,
        name: 'Design Systems Discussion',
        theme: 'dark-indigo',
        description: 'A space for designers and developers to chat about scalable UI patterns',
        waitingRoom: true,
        maxParticipants: 50,
        createdAt: '2024-01-15T10:00:00Z'
      });
      setParticipants([
        { id: 1, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=64&h=64&fit=crop&auto=format' },
        { id: 2, name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&auto=format' },
        { id: 3, name: 'Morgan Lee', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&auto=format' },
        { id: 4, name: 'Jordan Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&auto=format' }
      ]);
      setIsLoading(false);
    }, 800);
  }, [roomId]);

  const handleJoin = (anonymous = false) => {
    // TODO: connect API endpoint
    navigate(`/join/${roomId}?anonymous=${anonymous}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#050506] via-[#0B0A0F] to-[#050506] text-white">
        <Header />
        <div className="container mx-auto px-4 md:px-6 py-24 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <p className="text-white/60">Loading room preview...</p>
          </div>
        </div>
      </div>
    );
  }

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
        <div className="max-w-4xl mx-auto">
          {/* Room Info Section */}
          <section className="mb-16 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-[#5E6AD2] to-[#8B5CF6] bg-clip-text text-transparent">
              {room.name}
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              {room.description}
            </p>
            <div className="flex items-center justify-center gap-4 mt-6 text-sm text-white/50">
              <span className="flex items-center gap-2">
                <Icon name="Calendar" size={16} />
                Created {new Date(room.createdAt).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-2">
                <Icon name="Users" size={16} />
                Max {room.maxParticipants} people
              </span>
            </div>
          </section>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
            {/* Theme Display Section */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <Icon name="Palette" className="text-[#5E6AD2]" />
                Room Theme
              </h2>
              <GlassCard className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Current Theme</span>
                    <span className="px-3 py-1 bg-[#5E6AD2]/20 text-[#5E6AD2] rounded-full text-sm font-medium">
                      {room.theme}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 rounded-lg bg-gradient-to-br from-[#5E6AD2] to-[#8B5CF6] shadow-lg"></div>
                    <div className="h-20 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] shadow-lg"></div>
                    <div className="h-20 rounded-lg bg-gradient-to-br from-[#06B6D4] to-[#5E6AD2] shadow-lg"></div>
                  </div>
                  <p className="text-sm text-white/60">
                    Experience the sleek dark interface with vibrant accent colors
                  </p>
                </div>
              </GlassCard>
            </section>

            {/* Participant Count Section */}
            <section>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <Icon name="Users" className="text-[#8B5CF6]" />
                Active Participants ({participants.length})
              </h2>
              <GlassCard className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-white/80">Currently Online</span>
                    <span className="text-3xl font-bold text-white">{participants.length}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {participants.map((p) => (
                      <ParticipantBubble key={p.id} name={p.name} avatar={p.avatar} />
                    ))}
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#8B5CF6] rounded-full transition-all duration-500"
                      style={{ width: `${(participants.length / room.maxParticipants) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-white/60">
                    {room.maxParticipants - participants.length} spots remaining
                  </p>
                </div>
              </GlassCard>
            </section>
          </div>

          {/* Join Options Section */}
          <section className="mt-16">
            <h2 className="text-2xl font-semibold mb-8 text-center">Join the Conversation</h2>
            <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-6">
              <GlassCard className="p-8 text-center hover:bg-white/15 transition-all duration-300 cursor-pointer group"
                onClick={() => handleJoin(false)}>
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#5E6AD2] to-[#8B5CF6] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon name="User" size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Join as Member</h3>
                  <p className="text-white/60 text-sm">Use your profile and participate with your identity</p>
                </div>
                <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#8B5CF6] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/25 transition-all duration-300 active:scale-95">
                  Join Room
                </button>
              </GlassCard>

              <GlassCard className="p-8 text-center hover:bg-white/15 transition-all duration-300 cursor-pointer group"
                onClick={() => handleJoin(true)}>
                <div className="mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#06B6D4] to-[#5E6AD2] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon name="UserX" size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Join Anonymously</h3>
                  <p className="text-white/60 text-sm">Participate without revealing your identity</p>
                </div>
                <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-[#06B6D4] to-[#5E6AD2] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#06B6D4]/25 transition-all duration-300 active:scale-95">
                  Join Anonymously
                </button>
              </GlassCard>
            </div>

            {room.waitingRoom && (
              <div className="mt-8 max-w-2xl mx-auto">
                <GlassCard className="p-6 bg-yellow-500/10 border-yellow-500/20">
                  <div className="flex items-center gap-3">
                    <Icon name="Clock" className="text-yellow-400" />
                    <div>
                      <h4 className="font-semibold text-yellow-200">Waiting Room Enabled</h4>
                      <p className="text-sm text-yellow-300/80">The room moderator will approve your entry before you can join the conversation.</p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}