import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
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

const RoomHeader = ({ roomId, onCopy }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${window.location.origin}/room/${roomId}`);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="sticky top-0 z-20 bg-[#050506]/80 backdrop-blur-lg border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
          <Icon name="Hash" className="w-5 h-5 text-indigo-300" />
        </div>
        <div>
          <h1 className="text-white font-semibold">Room {roomId.slice(-6)}</h1>
          <p className="text-white/60 text-sm">link-based chat</p>
        </div>
      </div>
      <button
        onClick={handleCopy}
        className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 active:scale-95 transition-all duration-300 flex items-center gap-2"
      >
        <Icon name={copied ? 'Check' : 'Copy'} className="w-4 h-4" />
        {copied ? 'Copied!' : 'Copy Link'}
      </button>
    </div>
  );
};

const MessageBubble = ({ msg, isOwn }) => (
  <div className={`flex items-end gap-2 ${isOwn ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-xs md:max-w-md px-4 py-3 rounded-2xl shadow-lg ${isOwn ? 'bg-indigo-500 text-white' : 'bg-white/10 backdrop-blur border border-white/10 text-white'}`}>
      <div className="flex items-baseline gap-2">
        <span className="font-semibold text-sm">{msg.user}</span>
        <span className="text-xs opacity-60">{msg.time}</span>
      </div>
      <p className="mt-1">{msg.text}</p>
    </div>
  </div>
);

const MessagesContainer = ({ messages, currentUser }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
      {messages.map((msg, idx) => (
        <MessageBubble key={idx} msg={msg} isOwn={msg.user === currentUser} />
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

const MessageInput = ({ onSend }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <div className="px-6 py-4 border-t border-white/10 bg-[#050506]/60 backdrop-blur">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Type a message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 px-4 py-3 rounded-2xl bg-white/10 text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={handleSend}
          className="px-6 py-3 rounded-2xl bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95 transition-all duration-300 flex items-center gap-2"
        >
          <Icon name="Send" className="w-5 h-5" />
          Send
        </button>
      </div>
    </div>
  );
};

const ActiveUsersSidebar = ({ users }) => (
  <aside className="hidden md:flex w-64 bg-white/5 backdrop-blur border-l border-white/10 flex-col">
    <div className="px-6 py-4 border-b border-white/10">
      <h2 className="text-white font-semibold flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        Active Users ({users.length})
      </h2>
    </div>
    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
      {users.map((user) => (
        <div key={user.id} className="flex items-center gap-3">
          <img
            src={`https://images.unsplash.com/photo-${user.avatar}?w=40&h=40&fit=crop&auto=format&crop=face`}
            alt={user.name}
            className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/40x40/1a1a2e/eaeaea?text=U';
            }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-white truncate">{user.name}</p>
            <p className="text-white/60 text-xs">online</p>
          </div>
        </div>
      ))}
    </div>
  </aside>
);

export default function ChatRoom() {
  const { roomId } = useParams();
  const [messages, setMessages] = useState([
    { user: 'Alice', text: 'Hey everyone!', time: '10:23 AM' },
    { user: 'You', text: 'Hi Alice, welcome!', time: '10:24 AM' },
    { user: 'Bob', text: 'Nice to meet you all.', time: '10:25 AM' },
  ]);
  const [users, setUsers] = useState([
    { id: 1, name: 'Alice', avatar: '1497366811353-6870744d04b2' },
    { id: 2, name: 'You', avatar: '1522071820081-009f0129c71c' },
    { id: 3, name: 'Bob', avatar: '1600880292203-757bb62b4baf' },
  ]);

  const sendMessage = (text) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { user: 'You', text, time }]);
    // TODO: connect API endpoint /api/rooms/:roomId/messages
  };

  useEffect(() => {
    // TODO: connect WebSocket for real-time messages and user presence
  }, [roomId]);

  return (
    <div className="h-screen bg-[#050506] text-white flex flex-col">
      <Header />
      <div className="flex-1 flex overflow-hidden pt-16">
        <div className="flex-1 flex flex-col">
          <RoomHeader roomId={roomId} />
          <MessagesContainer messages={messages} currentUser="You" />
          <MessageInput onSend={sendMessage} />
        </div>
        <ActiveUsersSidebar users={users} />
      </div>
    </div>
  );
}