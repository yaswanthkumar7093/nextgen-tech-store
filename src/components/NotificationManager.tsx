import { ArrowDownIcon, ArrowUpIcon, Bell } from 'lucide-react';
import type { PriceUpdateNotification, Product } from '../types';
import type { CartItemData } from './Cart';

interface NotificationManagerProps {
  notifications: PriceUpdateNotification[];
  cartItems: CartItemData[];
  products: Product[];
}

export function NotificationManager({ notifications, cartItems, products }: NotificationManagerProps) {
  if (notifications.length === 0) return null;

  return (
    <div className="notifications-wrapper">
      {notifications.map(notif => {
        const isUp = notif.newPrice > notif.oldPrice;
        const product = products.find(p => p.id === notif.productId);
        const productName = product ? product.name : 'A product';
        
        return (
          <div key={notif.id} className={`notification-toast ${!isUp ? 'down' : ''}`}>
            <div className="notif-header">
              <Bell size={14} /> Price Update
            </div>
            <div className="notif-body">
              <strong>{productName}</strong> is now{' '}
              <span className={isUp ? 'price-change-up' : 'price-change-down'}>
                ${notif.newPrice.toFixed(2)}
              </span>{' '}
              (was ${notif.oldPrice.toFixed(2)})
              {isUp ? <ArrowUpIcon size={12} style={{marginLeft: '4px'}} /> : <ArrowDownIcon size={12} style={{marginLeft: '4px'}} />}
            </div>
          </div>
        );
      })}
    </div>
  );
}
