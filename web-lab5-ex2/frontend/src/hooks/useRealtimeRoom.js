import { useEffect, useEffectEvent, useState } from 'react';
import Pusher from 'pusher-js';

const { VITE_PUSHER_KEY: key, VITE_PUSHER_CLUSTER: cluster } = import.meta.env;

export function useRealtimeRoom(roomId, onMessage) {
  const receiveMessage = useEffectEvent(onMessage);
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    if (!key || !cluster) return;

    const client = new Pusher(key, { cluster });
    const channelName = 'room-' + roomId;
    const channel = client.subscribe(channelName);
    const handleConnectionState = ({ current }) => {
      setStatus(current === 'connected' ? 'subscribing' : current);
    };

    client.connection.bind('state_change', handleConnectionState);
    channel.bind('pusher:subscription_succeeded', () => setStatus('subscribed'));
    channel.bind('pusher:subscription_error', () => setStatus('subscription failed'));
    channel.bind('chat-message', (message) => receiveMessage(message));

    return () => {
      client.connection.unbind('state_change', handleConnectionState);
      channel.unbind_all();
      client.unsubscribe(channelName);
      client.disconnect();
    };
  }, [roomId]);

  return key && cluster ? status : 'not configured';
}
