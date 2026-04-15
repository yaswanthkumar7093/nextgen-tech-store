import { useState, useEffect, useCallback, useRef } from 'react';
import { io } from 'socket.io-client';
import type { Product, PriceUpdateNotification } from '../types';

export function useLivePrices() {
  const [products, setProducts] = useState<Product[]>([]);
  const [notifications, setNotifications] = useState<PriceUpdateNotification[]>([]);
  const notificationsRef = useRef<PriceUpdateNotification[]>([]);

  const addNotification = useCallback((notification: PriceUpdateNotification) => {
    setNotifications(prev => {
      const updated = [notification, ...prev].slice(0, 5); // keep max 5 notifications
      notificationsRef.current = updated;
      return updated;
    });

    // Auto remove notification after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  }, []);

  useEffect(() => {
    // Connect directly to backend port 3001, bypassing flaky Vite proxies
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    // For local network / localhost, hit 3001 directly
    const backendUrl = (hostname === 'localhost' || hostname.startsWith('192.168.'))
      ? `http://${hostname}:3001` 
      : `${protocol}//${hostname}`; // Fallback for tunnels if they handle port 80 mapping
      
    const socket = io(backendUrl, {
      transports: ['websocket', 'polling'], // Prioritize websocket to avoid polling connection drops
    });

    socket.on('connect', () => {
      console.log('Connected to live rates server');
    });

    // Receive initial products state
    socket.on('initial_products', (initialProducts: Product[]) => {
      setProducts(initialProducts);
    });

    // Receive batched price updates
    socket.on('price_updates', (data: { updates: PriceUpdateNotification[], products: Product[] }) => {
      setProducts(data.products);
      
      // Trigger notifications for each update
      data.updates.forEach(update => {
        addNotification(update);
      });
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from live rates server');
    });

    return () => {
      socket.disconnect();
    };
  }, [addNotification]);

  return { products, notifications, setNotifications, addNotification };
}
