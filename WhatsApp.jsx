import { MessageCircle } from 'lucide-react';
export const phone = '2348135079396';
export function waLink(message = 'Hello Mikems Hair, I am interested in your hair extensions. Please can you share your available collections and prices?') {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
export default function WhatsApp({ children = 'Chat on WhatsApp', message, className = 'btn btn-primary', icon = true }) {
  return <a className={className} href={waLink(message)} target="_blank" rel="noreferrer">{icon && <MessageCircle size={17}/>} {children}</a>;
}
