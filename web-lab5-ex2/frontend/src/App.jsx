import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, signInWithGoogle } from './firebase.js';
import { useRealtimeRoom } from './hooks/useRealtimeRoom.js';

function GoogleSignIn() {
  const [account, setAccount] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (auth) return onAuthStateChanged(auth, setAccount);
  }, []);

  async function signIn() {
    setPending(true);
    setError('');
    try {
      await signInWithGoogle();
    } catch {
      setError('Google sign-in failed.');
    } finally {
      setPending(false);
    }
  }

  if (!auth) return <p>Firebase authentication is not configured.</p>;
  if (account) return <p>Signed in as {account.displayName || account.email || account.uid}.</p>;

  return (
    <div>
      <button type="button" onClick={signIn} disabled={pending}>
        {pending ? 'Signing in…' : 'Sign in with Google'}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}

function RoomMessages({ roomId }) {
  const [messages, setMessages] = useState([]);
  const status = useRealtimeRoom(roomId, (message) => {
    if (typeof message?._id !== 'string') return;
    setMessages((previous) => previous.some((item) => item._id === message._id)
      ? previous
      : [...previous, message]);
  });

  return (
    <section aria-label="Room messages">
      <p role="status">Room connection: {status}</p>
      {messages.length === 0 ? <p>No messages received.</p> : (
        <ul aria-live="polite">
          {messages.map((message) => (
            <li key={message._id}><strong>{message.senderName}:</strong> {message.text}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function App() {
  const [roomId, setRoomId] = useState('demo');

  return (
    <main>
      <h1>Realtime Messages</h1>
      <GoogleSignIn />
      <label>
        Room
        <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
          <option value="demo">Demo</option>
          <option value="sandbox">Sandbox</option>
        </select>
      </label>
      <RoomMessages key={roomId} roomId={roomId} />
    </main>
  );
}
