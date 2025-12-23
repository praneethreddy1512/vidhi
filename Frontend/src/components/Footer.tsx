import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { toast } from 'sonner';

const footerLinks = {
  shop: [
    { name: 'Shirts', path: '/shop?category=shirts' },
    { name: 'Trousers', path: '/shop?category=trousers' },
    { name: 'T-Shirts', path: '/shop?category=tshirts' },
    { name: 'Jeans', path: '/shop?category=jeans' },
  ],
  company: [
    { name: 'Who We Are', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Terms & Conditions', path: '/terms' },
    { name: 'Privacy Policy', path: '/privacy' },
  ],
  support: [
    { name: 'Track Order', path: '/track-order' },
    { name: 'Returns & Exchanges', path: '/returns' },
    { name: 'Shipping Policy', path: '/shipping' },
    { name: 'Contact Us', path: '/contact' },
  ],
};

const socialLinks = [
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Youtube, href: '#', label: 'Youtube' },
];

export const Footer = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Subscribed!', {
        description: 'Welcome to the club.',
        style: { background: 'black', color: 'white' }
      });
      setEmail('');
    }
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-white/10">
      <div className="container-main">
        {/* Top Section: Newsletter & Socials */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16 border-b border-white/10 pb-12">

          <div className="max-w-md w-full">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wider mb-4">
              Sign up & Get 20% Off
            </h3>
            <p className="text-gray-400 mb-6">
              Be the first to know about new drops, sales, and exclusive events.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-0 w-full">
              <Input
                type="email"
                placeholder="ENTER YOUR EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent border-white/20 text-white placeholder:text-gray-500 rounded-none h-12 border-r-0 focus:ring-0 focus:border-white w-full uppercase"
              />
              <Button type="submit" className="bg-white text-black hover:bg-gray-200 rounded-none h-12 px-8 font-bold uppercase tracking-wider">
                Join
              </Button>
            </form>
          </div>

          <div className="flex gap-4">
            {socialLinks.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="h-10 w-10 text-white hover:text-gray-400 transition-colors"
              >
                <Icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-display text-4xl font-bold uppercase tracking-tighter">SNITCH</span>
            </Link>
            <p className="text-gray-500 text-sm mb-6 max-w-xs leading-relaxed">
              Crafted for the modern rebel. Where style meets substance.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
              Shop
            </h4>
            <ul className="space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white transition-colors uppercase tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white transition-colors uppercase tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest mb-6">
              Support
            </h4>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 hover:text-white transition-colors uppercase tracking-wide"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-600 uppercase tracking-wider">
          <p>© 2024 SNITCH. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Made with in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
