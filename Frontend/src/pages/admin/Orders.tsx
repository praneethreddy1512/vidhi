import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AdminOrders = () => (
  <div className="min-h-screen bg-background p-8">
    <div className="max-w-6xl mx-auto">
      <Button asChild variant="ghost" className="mb-4">
        <Link to="/admin"><ArrowLeft className="h-4 w-4 mr-2" />Back to Dashboard</Link>
      </Button>
      <h1 className="font-display text-3xl font-bold mb-4">Order Management</h1>
      <p className="text-muted-foreground">Full order management with status updates coming with backend integration.</p>
    </div>
  </div>
);

export default AdminOrders;
