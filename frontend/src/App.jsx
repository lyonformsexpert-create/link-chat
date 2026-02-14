import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/Home';
import ChatRoom from '@pages/Chat Room';
import CreateRoom from '@pages/Create Room';
import RoomPreview from '@pages/Room Preview';
import UsernameEntry from '@pages/Username Entry';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/room/:roomId" element={<ChatRoom />} />
        <Route path="/create" element={<CreateRoom />} />
        <Route path="/preview/:roomId" element={<RoomPreview />} />
        <Route path="/join/:roomId" element={<UsernameEntry />} />
      </Routes>
    </div>
  );
}

export default App;