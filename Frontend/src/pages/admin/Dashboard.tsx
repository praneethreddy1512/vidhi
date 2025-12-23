import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Box, Home, LogOut, Package, Settings, ShoppingCart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';

const sidebarLinks = [
  { icon: BarChart3, label: 'Dashboard', path: '/admin' },
  { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
  { icon: Box, label: 'Products', path: '/admin/products' },
  { icon: Users, label: 'Users', path: '/admin/users' },
];

const stats = [
  { label: 'Total Orders', value: '1,234', change: '+12%', color: 'bg-accent' },
  { label: 'Pending Orders', value: '56', change: '-5%', color: 'bg-destructive' },
  { label: 'Revenue', value: '₹12.4L', change: '+23%', color: 'bg-green-500' },
  { label: 'Users', value: '3,456', change: '+8%', color: 'bg-blue-500' },
];

const recentOrders = [
  { id: 'ORD-001', customer: 'Rahul Sharma', amount: 4999, status: 'Delivered', date: '2024-01-15' },
  { id: 'ORD-002', customer: 'Arjun Patel', amount: 8999, status: 'Shipped', date: '2024-01-15' },
  { id: 'ORD-003', customer: 'Vikram Singh', amount: 2499, status: 'Pending', date: '2024-01-14' },
  { id: 'ORD-004', customer: 'Amit Kumar', amount: 12999, status: 'Confirmed', date: '2024-01-14' },
];

const AdminDashboard = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-4 flex flex-col">
        <div className="mb-8">
          <Link to="/" className="font-display text-2xl font-bold">VIDHI</Link>
          <p className="text-xs text-muted-foreground">Admin Portal</p>
        </div>

        <nav className="flex-1 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                location.pathname === link.path
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <link.icon className="h-5 w-5" />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="pt-4 border-t border-border space-y-2">
          <div className="flex items-center justify-between px-3">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
          <Link to="/" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground">
            <Home className="h-5 w-5" />
            Back to Store
          </Link>
          <Link to="/auth" className="flex items-center gap-3 px-3 py-2 text-destructive">
            <LogOut className="h-5 w-5" />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold mb-8">Dashboard</h1>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-card rounded-lg border border-border p-6">
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold mb-1">{stat.value}</p>
                <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-500' : 'text-destructive'}`}>
                  {stat.change} from last month
                </p>
              </div>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="bg-card rounded-lg border border-border">
            <div className="p-6 border-b border-border flex justify-between items-center">
              <h2 className="font-display text-xl font-semibold">Recent Orders</h2>
              <Button asChild variant="outline" size="sm">
                <Link to="/admin/orders">View All</Link>
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="text-left px-6 py-3 text-sm font-medium">Order ID</th>
                    <th className="text-left px-6 py-3 text-sm font-medium">Customer</th>
                    <th className="text-left px-6 py-3 text-sm font-medium">Amount</th>
                    <th className="text-left px-6 py-3 text-sm font-medium">Status</th>
                    <th className="text-left px-6 py-3 text-sm font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-t border-border">
                      <td className="px-6 py-4 text-sm font-medium">{order.id}</td>
                      <td className="px-6 py-4 text-sm">{order.customer}</td>
                      <td className="px-6 py-4 text-sm">₹{order.amount.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                          'bg-accent/20 text-accent'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;
