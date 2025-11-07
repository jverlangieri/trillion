import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  List,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Clock,
  Star,
  Heart,
  Bookmark,
  MoreHorizontal,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  AlertTriangle,
  Info,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  FileText,
  Image,
  Video,
  Music,
  Download,
  Upload,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  Copy,
  CheckCircle2,
  Eye,
  Settings,
  Bell,
  Search,
  Filter,
  Globe,
  Smartphone,
  Monitor,
  Wifi,
  Battery,
  Volume2,
  Camera,
  Mic,
  MessageSquare,
  Package,
  Truck,
  CreditCard,
  Wallet,
  Shield,
  Lock,
  Key,
  ExternalLink,
  ArrowRight,
  Activity,
  Zap,
  Target,
  Award,
  Crown,
  Flag
} from 'lucide-react';
import { useState } from 'react';

export function ListGroupPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const toggleSelection = (id: string) => {
    const newSelection = new Set(selectedItems);
    if (newSelection.has(id)) {
      newSelection.delete(id);
    } else {
      newSelection.add(id);
    }
    setSelectedItems(newSelection);
  };

  // Sample data for different list types
  const contactsList = [
    {
      id: '1',
      name: 'John Trader',
      email: 'john@example.com',
      phone: '+1 (555) 123-4567',
      role: 'Senior Analyst',
      avatar: '/api/placeholder/40/40',
      status: 'online',
      lastSeen: '2 min ago'
    },
    {
      id: '2',
      name: 'Sarah Portfolio',
      email: 'sarah@example.com',
      phone: '+1 (555) 234-5678',
      role: 'Portfolio Manager',
      avatar: '/api/placeholder/40/40',
      status: 'away',
      lastSeen: '15 min ago'
    },
    {
      id: '3',
      name: 'Mike Research',
      email: 'mike@example.com',
      phone: '+1 (555) 345-6789',
      role: 'Research Director',
      avatar: '/api/placeholder/40/40',
      status: 'offline',
      lastSeen: '2 hours ago'
    },
    {
      id: '4',
      name: 'Lisa Analytics',
      email: 'lisa@example.com',
      phone: '+1 (555) 456-7890',
      role: 'Data Scientist',
      avatar: '/api/placeholder/40/40',
      status: 'online',
      lastSeen: 'Just now'
    }
  ];

  const stocksList = [
    {
      id: 'AAPL',
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 150.25,
      change: 2.34,
      changePercent: 1.58,
      volume: '2.5M',
      marketCap: '2.45T',
      sector: 'Technology',
      status: 'active'
    },
    {
      id: 'GOOGL',
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 2845.67,
      change: -15.23,
      changePercent: -0.53,
      volume: '1.2M',
      marketCap: '1.85T',
      sector: 'Technology',
      status: 'active'
    },
    {
      id: 'MSFT',
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      price: 342.89,
      change: 5.67,
      changePercent: 1.68,
      volume: '3.1M',
      marketCap: '2.55T',
      sector: 'Technology',
      status: 'active'
    },
    {
      id: 'TSLA',
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 245.67,
      change: -12.45,
      changePercent: -4.82,
      volume: '8.7M',
      marketCap: '780B',
      sector: 'Automotive',
      status: 'volatile'
    }
  ];

  const transactionsList = [
    {
      id: 'tx1',
      type: 'buy',
      symbol: 'AAPL',
      quantity: 100,
      price: 148.50,
      total: 14850.00,
      date: '2024-01-15',
      time: '09:30 AM',
      status: 'completed',
      orderId: 'ORD-001'
    },
    {
      id: 'tx2',
      type: 'sell',
      symbol: 'GOOGL',
      quantity: 5,
      price: 2850.00,
      total: 14250.00,
      date: '2024-01-15',
      time: '10:15 AM',
      status: 'completed',
      orderId: 'ORD-002'
    },
    {
      id: 'tx3',
      type: 'buy',
      symbol: 'MSFT',
      quantity: 50,
      price: 340.00,
      total: 17000.00,
      date: '2024-01-15',
      time: '11:00 AM',
      status: 'pending',
      orderId: 'ORD-003'
    },
    {
      id: 'tx4',
      type: 'sell',
      symbol: 'TSLA',
      quantity: 25,
      price: 250.00,
      total: 6250.00,
      date: '2024-01-15',
      time: '02:30 PM',
      status: 'failed',
      orderId: 'ORD-004'
    }
  ];

  const notificationsList = [
    {
      id: 'n1',
      type: 'price_alert',
      title: 'Price Alert Triggered',
      message: 'AAPL has reached your target price of $150.00',
      time: '2 minutes ago',
      read: false,
      icon: Target,
      color: 'text-primary'
    },
    {
      id: 'n2',
      type: 'order_filled',
      title: 'Order Executed',
      message: 'Your buy order for 100 shares of MSFT has been filled',
      time: '15 minutes ago',
      read: false,
      icon: CheckCircle,
      color: 'text-success'
    },
    {
      id: 'n3',
      type: 'market_news',
      title: 'Market Update',
      message: 'Tech sector showing strong performance today',
      time: '1 hour ago',
      read: true,
      icon: BarChart3,
      color: 'text-blue-600'
    },
    {
      id: 'n4',
      type: 'risk_warning',
      title: 'Risk Alert',
      message: 'High volatility detected in your portfolio',
      time: '2 hours ago',
      read: true,
      icon: AlertTriangle,
      color: 'text-warning'
    }
  ];

  const filesList = [
    {
      id: 'f1',
      name: 'Q4_Portfolio_Report.pdf',
      type: 'pdf',
      size: '2.4 MB',
      modified: '2024-01-15',
      icon: FileText,
      color: 'text-red-600'
    },
    {
      id: 'f2',
      name: 'Market_Analysis_Charts.xlsx',
      type: 'excel',
      size: '1.8 MB',
      modified: '2024-01-14',
      icon: BarChart3,
      color: 'text-green-600'
    },
    {
      id: 'f3',
      name: 'Trading_Strategy_Presentation.pptx',
      type: 'powerpoint',
      size: '5.2 MB',
      modified: '2024-01-13',
      icon: FileText,
      color: 'text-orange-600'
    },
    {
      id: 'f4',
      name: 'Risk_Assessment_Data.csv',
      type: 'csv',
      size: '892 KB',
      modified: '2024-01-12',
      icon: FileText,
      color: 'text-blue-600'
    }
  ];

  // List component variants
  const BasicListItem = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <div className={`flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors ${className}`}>
      {children}
    </div>
  );

  const ContactListItem = ({ contact }: { contact: any }) => (
    <BasicListItem>
      <div className="flex items-center space-x-3">
        <div className="relative">
          <Avatar className="h-10 w-10">
            <AvatarImage src={contact.avatar} alt={contact.name} />
            <AvatarFallback>{contact.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background ${
            contact.status === 'online' ? 'bg-success' : 
            contact.status === 'away' ? 'bg-warning' : 'bg-muted-foreground'
          }`} />
        </div>
        <div>
          <h4 className="font-medium font-display">{contact.name}</h4>
          <p className="text-sm text-muted-foreground font-body">{contact.role}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <div className="text-right">
          <p className="text-sm text-muted-foreground font-body">{contact.lastSeen}</p>
        </div>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </BasicListItem>
  );

  const StockListItem = ({ stock }: { stock: any }) => (
    <BasicListItem>
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <span className="font-semibold text-primary font-display">{stock.symbol.slice(0, 2)}</span>
        </div>
        <div>
          <h4 className="font-medium font-display">{stock.symbol}</h4>
          <p className="text-sm text-muted-foreground font-body">{stock.name}</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="font-semibold font-mono">${stock.price.toFixed(2)}</p>
          <div className="flex items-center space-x-1">
            {stock.change >= 0 ? (
              <TrendingUp className="h-3 w-3 text-success" />
            ) : (
              <TrendingDown className="h-3 w-3 text-destructive" />
            )}
            <span className={`text-sm font-mono ${stock.change >= 0 ? 'text-success' : 'text-destructive'}`}>
              {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </BasicListItem>
  );

  const TransactionListItem = ({ transaction }: { transaction: any }) => (
    <BasicListItem>
      <div className="flex items-center space-x-3">
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${
          transaction.type === 'buy' ? 'bg-success/10' : 'bg-destructive/10'
        }`}>
          {transaction.type === 'buy' ? (
            <Plus className={`h-5 w-5 text-success`} />
          ) : (
            <Minus className={`h-5 w-5 text-destructive`} />
          )}
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h4 className="font-medium font-display">
              {transaction.type.toUpperCase()} {transaction.symbol}
            </h4>
            <Badge variant={
              transaction.status === 'completed' ? 'success' : 
              transaction.status === 'pending' ? 'warning' : 'destructive'
            }>
              {transaction.status}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground font-body">
            {transaction.quantity} shares @ ${transaction.price.toFixed(2)}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold font-mono">${transaction.total.toLocaleString()}</p>
        <p className="text-sm text-muted-foreground font-body">{transaction.time}</p>
      </div>
    </BasicListItem>
  );

  const NotificationListItem = ({ notification }: { notification: any }) => {
    const IconComponent = notification.icon;
    return (
      <BasicListItem className={notification.read ? 'opacity-60' : ''}>
        <div className="flex items-center space-x-3">
          <div className={`flex items-center justify-center w-10 h-10 bg-muted rounded-lg`}>
            <IconComponent className={`h-5 w-5 ${notification.color}`} />
          </div>
          <div className="flex-1">
            <h4 className="font-medium font-display">{notification.title}</h4>
            <p className="text-sm text-muted-foreground font-body">{notification.message}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="text-right">
            <p className="text-sm text-muted-foreground font-body">{notification.time}</p>
          </div>
          {!notification.read && (
            <div className="w-2 h-2 bg-primary rounded-full" />
          )}
        </div>
      </BasicListItem>
    );
  };

  const FileListItem = ({ file }: { file: any }) => {
    const IconComponent = file.icon;
    return (
      <BasicListItem>
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
            <IconComponent className={`h-5 w-5 ${file.color}`} />
          </div>
          <div>
            <h4 className="font-medium font-display">{file.name}</h4>
            <p className="text-sm text-muted-foreground font-body">
              {file.size} • Modified {file.modified}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Download className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Share className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </BasicListItem>
    );
  };

  const SelectableListItem = ({ item, isSelected, onToggle }: { item: any, isSelected: boolean, onToggle: () => void }) => (
    <BasicListItem className={isSelected ? 'bg-primary/10 border-primary/20' : ''}>
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={onToggle}
          className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
        />
        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
          <span className="font-semibold text-primary font-display">{item.symbol?.slice(0, 2) || item.name?.slice(0, 2)}</span>
        </div>
        <div>
          <h4 className="font-medium font-display">{item.symbol || item.name}</h4>
          <p className="text-sm text-muted-foreground font-body">{item.name || item.email}</p>
        </div>
      </div>
      <div className="text-right">
        {item.price && (
          <p className="font-semibold font-mono">${item.price.toFixed(2)}</p>
        )}
        {item.role && (
          <p className="text-sm text-muted-foreground font-body">{item.role}</p>
        )}
      </div>
    </BasicListItem>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <List className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">List Groups</h1>
            <p className="text-muted-foreground font-body">Organized collections of related items with consistent formatting</p>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20">
          Complete
        </Badge>
      </div>

      {/* Overview */}
      <section>
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Contacts</h3>
                <p className="text-sm text-muted-foreground font-body">
                  User profiles with status indicators and actions
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Data Lists</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Financial data, stocks, and trading information
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Bell className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Notifications</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Activity feeds and notification streams
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Interactive</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Selectable items with actions and controls
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Basic List */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <List className="h-5 w-5 mr-2 text-primary" />
              Basic List Groups
            </CardTitle>
            <CardDescription className="font-body">
              Simple list layouts with consistent item structure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Simple Text List */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Simple Text List</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <BasicListItem>
                    <span className="font-medium font-display">Portfolio Overview</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                  <BasicListItem>
                    <span className="font-medium font-display">Trading History</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                  <BasicListItem>
                    <span className="font-medium font-display">Market Analysis</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                  <BasicListItem>
                    <span className="font-medium font-display">Account Settings</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                </div>
              </div>

              {/* List with Icons */}
              <div>
                <h4 className="font-semibold mb-3 font-display">List with Icons</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <span className="font-medium font-display">Dashboard</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <DollarSign className="h-5 w-5 text-success" />
                      <span className="font-medium font-display">Portfolio</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="h-5 w-5 text-blue-600" />
                      <span className="font-medium font-display">Trading</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <Settings className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium font-display">Settings</span>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </BasicListItem>
                </div>
              </div>

              {/* List with Badges */}
              <div>
                <h4 className="font-semibold mb-3 font-display">List with Status Badges</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <Activity className="h-5 w-5 text-success" />
                      <div>
                        <span className="font-medium font-display">Market Status</span>
                        <p className="text-sm text-muted-foreground font-body">NYSE Trading</p>
                      </div>
                    </div>
                    <Badge variant="success">Open</Badge>
                  </BasicListItem>
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-primary" />
                      <div>
                        <span className="font-medium font-display">Account Security</span>
                        <p className="text-sm text-muted-foreground font-body">Two-factor authentication</p>
                      </div>
                    </div>
                    <Badge variant="success">Enabled</Badge>
                  </BasicListItem>
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <AlertTriangle className="h-5 w-5 text-warning" />
                      <div>
                        <span className="font-medium font-display">Risk Assessment</span>
                        <p className="text-sm text-muted-foreground font-body">Portfolio risk level</p>
                      </div>
                    </div>
                    <Badge variant="warning">Moderate</Badge>
                  </BasicListItem>
                  <BasicListItem>
                    <div className="flex items-center space-x-3">
                      <Wifi className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <span className="font-medium font-display">Data Connection</span>
                        <p className="text-sm text-muted-foreground font-body">Real-time market data</p>
                      </div>
                    </div>
                    <Badge variant="outline">Disconnected</Badge>
                  </BasicListItem>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact List */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <User className="h-5 w-5 mr-2 text-primary" />
              Contact Lists
            </CardTitle>
            <CardDescription className="font-body">
              User profiles with avatars, status indicators, and contact information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 font-display">Team Members</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  {contactsList.map((contact) => (
                    <ContactListItem key={contact.id} contact={contact} />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Contact List Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const ContactListItem = ({ contact }) => (
  <div className="flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50">
    <div className="flex items-center space-x-3">
      <div className="relative">
        <Avatar className="h-10 w-10">
          <AvatarImage src={contact.avatar} alt={contact.name} />
          <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className={\`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background \${
          contact.status === 'online' ? 'bg-success' : 
          contact.status === 'away' ? 'bg-warning' : 'bg-muted-foreground'
        }\`} />
      </div>
      <div>
        <h4 className="font-medium">{contact.name}</h4>
        <p className="text-sm text-muted-foreground">{contact.role}</p>
      </div>
    </div>
    <div className="flex items-center space-x-2">
      <div className="text-right">
        <p className="text-sm text-muted-foreground">{contact.lastSeen}</p>
      </div>
      <Button variant="ghost" size="sm">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </div>
  </div>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Contact list with avatar, status indicator, and actions</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const ContactListItem = ({ contact }) => (
  <div className="flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50">
    <div className="flex items-center space-x-3">
      <div className="relative">
        <Avatar className="h-10 w-10">
          <AvatarImage src={contact.avatar} alt={contact.name} />
          <AvatarFallback>{contact.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className={\`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-background \${
          contact.status === 'online' ? 'bg-success' : 
          contact.status === 'away' ? 'bg-warning' : 'bg-muted-foreground'
        }\`} />
      </div>
      <div>
        <h4 className="font-medium">{contact.name}</h4>
        <p className="text-sm text-muted-foreground">{contact.role}</p>
      </div>
    </div>
    <div className="flex items-center space-x-2">
      <div className="text-right">
        <p className="text-sm text-muted-foreground">{contact.lastSeen}</p>
      </div>
      <Button variant="ghost" size="sm">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </div>
  </div>
);`, 'contact-list')}
                    >
                      {copiedCode === 'contact-list' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Trading Data Lists */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <BarChart3 className="h-5 w-5 mr-2 text-primary" />
              Trading Data Lists
            </CardTitle>
            <CardDescription className="font-body">
              Financial data presentation with prices, changes, and trading information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Stock List */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Stock Watchlist</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  {stocksList.map((stock) => (
                    <StockListItem key={stock.id} stock={stock} />
                  ))}
                </div>
              </div>

              {/* Transaction List */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Recent Transactions</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  {transactionsList.map((transaction) => (
                    <TransactionListItem key={transaction.id} transaction={transaction} />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Notification Lists */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Bell className="h-5 w-5 mr-2 text-primary" />
              Notification Lists
            </CardTitle>
            <CardDescription className="font-body">
              Activity feeds and notification streams with read/unread states
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 font-display">Recent Notifications</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  {notificationsList.map((notification) => (
                    <NotificationListItem key={notification.id} notification={notification} />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Notification List Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const NotificationListItem = ({ notification }) => {
  const IconComponent = notification.icon;
  return (
    <div className={\`flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors \${notification.read ? 'opacity-60' : ''}\`}>
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
          <IconComponent className={\`h-5 w-5 \${notification.color}\`} />
        </div>
        <div className="flex-1">
          <h4 className="font-medium">{notification.title}</h4>
          <p className="text-sm text-muted-foreground">{notification.message}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <div className="text-right">
          <p className="text-sm text-muted-foreground">{notification.time}</p>
        </div>
        {!notification.read && (
          <div className="w-2 h-2 bg-primary rounded-full" />
        )}
      </div>
    </div>
  );
};`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Notification list with read/unread indicators</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const NotificationListItem = ({ notification }) => {
  const IconComponent = notification.icon;
  return (
    <div className={\`flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors \${notification.read ? 'opacity-60' : ''}\`}>
      <div className="flex items-center space-x-3">
        <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg">
          <IconComponent className={\`h-5 w-5 \${notification.color}\`} />
        </div>
        <div className="flex-1">
          <h4 className="font-medium">{notification.title}</h4>
          <p className="text-sm text-muted-foreground">{notification.message}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <div className="text-right">
          <p className="text-sm text-muted-foreground">{notification.time}</p>
        </div>
        {!notification.read && (
          <div className="w-2 h-2 bg-primary rounded-full" />
        )}
      </div>
    </div>
  );
};`, 'notification-list')}
                    >
                      {copiedCode === 'notification-list' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* File Lists */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              File Lists
            </CardTitle>
            <CardDescription className="font-body">
              Document and file management with type indicators and actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 font-display">Document Library</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  {filesList.map((file) => (
                    <FileListItem key={file.id} file={file} />
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Interactive Lists */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <CheckCircle className="h-5 w-5 mr-2 text-primary" />
              Interactive Lists
            </CardTitle>
            <CardDescription className="font-body">
              Selectable lists with checkboxes and bulk actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold font-display">Selectable Stock List</h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground font-body">
                      {selectedItems.size} selected
                    </span>
                    {selectedItems.size > 0 && (
                      <Button size="sm" variant="outline" onClick={() => setSelectedItems(new Set())}>
                        Clear Selection
                      </Button>
                    )}
                  </div>
                </div>
                <div className="border border-border rounded-lg overflow-hidden">
                  {stocksList.map((stock) => (
                    <SelectableListItem
                      key={stock.id}
                      item={stock}
                      isSelected={selectedItems.has(stock.id)}
                      onToggle={() => toggleSelection(stock.id)}
                    />
                  ))}
                </div>
                {selectedItems.size > 0 && (
                  <div className="flex items-center space-x-2 mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
                    <span className="text-sm font-medium font-body">Bulk Actions:</span>
                    <Button size="sm">Add to Watchlist</Button>
                    <Button size="sm" variant="outline">Export Data</Button>
                    <Button size="sm" variant="outline">Set Alerts</Button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Selectable List Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const [selectedItems, setSelectedItems] = useState(new Set());

const toggleSelection = (id) => {
  const newSelection = new Set(selectedItems);
  if (newSelection.has(id)) {
    newSelection.delete(id);
  } else {
    newSelection.add(id);
  }
  setSelectedItems(newSelection);
};

const SelectableListItem = ({ item, isSelected, onToggle }) => (
  <div className={\`flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors \${isSelected ? 'bg-primary/10 border-primary/20' : ''}\`}>
    <div className="flex items-center space-x-3">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onToggle}
        className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
      />
      <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
        <span className="font-semibold text-primary">{item.symbol.slice(0, 2)}</span>
      </div>
      <div>
        <h4 className="font-medium">{item.symbol}</h4>
        <p className="text-sm text-muted-foreground">{item.name}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-semibold font-mono">\${item.price.toFixed(2)}</p>
    </div>
  </div>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Selectable list with state management and bulk actions</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const [selectedItems, setSelectedItems] = useState(new Set());

const toggleSelection = (id) => {
  const newSelection = new Set(selectedItems);
  if (newSelection.has(id)) {
    newSelection.delete(id);
  } else {
    newSelection.add(id);
  }
  setSelectedItems(newSelection);
};

const SelectableListItem = ({ item, isSelected, onToggle }) => (
  <div className={\`flex items-center justify-between p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors \${isSelected ? 'bg-primary/10 border-primary/20' : ''}\`}>
    <div className="flex items-center space-x-3">
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onToggle}
        className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
      />
      <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
        <span className="font-semibold text-primary">{item.symbol.slice(0, 2)}</span>
      </div>
      <div>
        <h4 className="font-medium">{item.symbol}</h4>
        <p className="text-sm text-muted-foreground">{item.name}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="font-semibold font-mono">\${item.price.toFixed(2)}</p>
    </div>
  </div>
);`, 'selectable-list')}
                    >
                      {copiedCode === 'selectable-list' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Best Practices */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
              Best Practices
            </CardTitle>
            <CardDescription className="font-body">
              Guidelines for effective list design and user experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Maintain consistent item heights and padding</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use clear visual hierarchy with typography</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide hover states for interactive items</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use icons and avatars for visual identification</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Align content consistently across items</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Interaction Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Make clickable areas large enough for easy interaction</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear feedback for selection states</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include keyboard navigation support</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Group related actions together</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use loading states for dynamic content</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading-Specific Considerations</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingUp className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Financial Data</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use monospace fonts for prices</li>
                    <li>• Color-code gains and losses</li>
                    <li>• Show percentage changes</li>
                    <li>• Include trend indicators</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <User className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">User Lists</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show online/offline status</li>
                    <li>• Include role or title information</li>
                    <li>• Provide contact actions</li>
                    <li>• Use consistent avatar sizing</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Bell className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Notifications</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Distinguish read from unread</li>
                    <li>• Show timestamps clearly</li>
                    <li>• Use appropriate urgency indicators</li>
                    <li>• Provide quick actions</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}