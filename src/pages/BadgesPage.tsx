import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Tag,
  Copy,
  CheckCircle,
  Eye,
  Star,
  Bell,
  Mail,
  ShoppingCart,
  Heart,
  Bookmark,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  Clock,
  User,
  Users,
  Settings,
  Filter,
  Search,
  Download,
  Upload,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ChevronRight,
  Target,
  Activity,
  Zap,
  Shield,
  Crown,
  Award,
  Flame,
  MessageSquare,
  Phone,
  Calendar,
  MapPin,
  Globe,
  Camera,
  Video,
  Music,
  FileText,
  Image,
  Folder,
  Archive,
  Package,
  Truck,
  Store,
  CreditCard,
  Wallet,
  PieChart,
  LineChart,
  Layers,
  Grid3X3,
  List,
  MoreHorizontal
} from 'lucide-react';
import { useState } from 'react';

export function BadgesPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Contextual badge variants using mTrade semantic colors
  const contextualBadges = [
    {
      variant: 'default',
      label: 'Default',
      description: 'Standard badge for general use',
      className: 'bg-primary text-primary-foreground',
      textColor: 'text-primary-foreground'
    },
    {
      variant: 'secondary',
      label: 'Secondary',
      description: 'Subtle badge for secondary information',
      className: 'bg-secondary text-secondary-foreground',
      textColor: 'text-secondary-foreground'
    },
    {
      variant: 'success',
      label: 'Success',
      description: 'Positive outcomes and confirmations',
      className: 'bg-success text-success-foreground',
      textColor: 'text-success-foreground'
    },
    {
      variant: 'warning',
      label: 'Warning',
      description: 'Caution and attention required',
      className: 'bg-warning text-warning-foreground',
      textColor: 'text-warning-foreground'
    },
    {
      variant: 'destructive',
      label: 'Error',
      description: 'Errors and critical issues',
      className: 'bg-destructive text-destructive-foreground',
      textColor: 'text-destructive-foreground'
    },
    {
      variant: 'outline',
      label: 'Outline',
      description: 'Minimal badge with border only',
      className: 'border border-input bg-background text-foreground',
      textColor: 'text-foreground'
    }
  ];

  // Size variations for different heading levels
  const sizeBadges = [
    {
      size: 'xs',
      label: 'Extra Small',
      className: 'text-xs px-2 py-0.5',
      usage: 'Small labels, fine print',
      headingSize: 'text-sm',
      headingText: 'Small Heading'
    },
    {
      size: 'sm',
      label: 'Small',
      className: 'text-xs px-2.5 py-0.5',
      usage: 'Default size, most common',
      headingSize: 'text-base',
      headingText: 'Medium Heading'
    },
    {
      size: 'md',
      label: 'Medium',
      className: 'text-sm px-3 py-1',
      usage: 'Larger labels, emphasis',
      headingSize: 'text-lg',
      headingText: 'Large Heading'
    },
    {
      size: 'lg',
      label: 'Large',
      className: 'text-sm px-4 py-1.5',
      usage: 'Prominent badges, headers',
      headingSize: 'text-xl',
      headingText: 'Extra Large Heading'
    },
    {
      size: 'xl',
      label: 'Extra Large',
      className: 'text-base px-5 py-2',
      usage: 'Hero sections, major status',
      headingSize: 'text-2xl',
      headingText: 'Hero Heading'
    }
  ];

  // Trading-specific badge examples
  const tradingBadges = [
    {
      category: 'Position Status',
      badges: [
        { label: 'Long', variant: 'success', icon: TrendingUp },
        { label: 'Short', variant: 'destructive', icon: TrendingDown },
        { label: 'Closed', variant: 'secondary', icon: CheckCircle },
        { label: 'Pending', variant: 'warning', icon: Clock }
      ]
    },
    {
      category: 'Order Types',
      badges: [
        { label: 'Market', variant: 'default', icon: Zap },
        { label: 'Limit', variant: 'outline', icon: Target },
        { label: 'Stop Loss', variant: 'destructive', icon: Shield },
        { label: 'Take Profit', variant: 'success', icon: DollarSign }
      ]
    },
    {
      category: 'Account Tiers',
      badges: [
        { label: 'Basic', variant: 'secondary', icon: User },
        { label: 'Premium', variant: 'default', icon: Star },
        { label: 'Pro', variant: 'warning', icon: Crown },
        { label: 'Elite', variant: 'success', icon: Award }
      ]
    },
    {
      category: 'Market Status',
      badges: [
        { label: 'Open', variant: 'success', icon: Activity },
        { label: 'Closed', variant: 'secondary', icon: Clock },
        { label: 'Pre-Market', variant: 'warning', icon: AlertTriangle },
        { label: 'After Hours', variant: 'outline', icon: Info }
      ]
    }
  ];

  // Button with count badges examples
  const buttonCountExamples = [
    {
      category: 'Navigation & Menus',
      buttons: [
        { label: 'Messages', icon: Mail, count: 5, variant: 'destructive' },
        { label: 'Notifications', icon: Bell, count: 12, variant: 'warning' },
        { label: 'Cart', icon: ShoppingCart, count: 3, variant: 'default' },
        { label: 'Favorites', icon: Heart, count: 8, variant: 'success' }
      ]
    },
    {
      category: 'Trading Actions',
      buttons: [
        { label: 'Open Orders', icon: BarChart3, count: 7, variant: 'default' },
        { label: 'Watchlist', icon: Star, count: 15, variant: 'warning' },
        { label: 'Alerts', icon: Bell, count: 3, variant: 'destructive' },
        { label: 'Positions', icon: TrendingUp, count: 4, variant: 'success' }
      ]
    },
    {
      category: 'Content Management',
      buttons: [
        { label: 'Documents', icon: FileText, count: 23, variant: 'outline' },
        { label: 'Reports', icon: BarChart3, count: 6, variant: 'secondary' },
        { label: 'Downloads', icon: Download, count: 2, variant: 'default' },
        { label: 'Uploads', icon: Upload, count: 1, variant: 'success' }
      ]
    }
  ];

  // Corner positioned badges examples
  const cornerBadgeExamples = [
    {
      category: 'Profile & User',
      items: [
        { 
          label: 'User Profile', 
          icon: User, 
          badge: { count: 3, variant: 'destructive', position: 'top-right' },
          description: 'Unread notifications'
        },
        { 
          label: 'Settings', 
          icon: Settings, 
          badge: { count: 1, variant: 'warning', position: 'top-right' },
          description: 'Pending updates'
        },
        { 
          label: 'Messages', 
          icon: MessageSquare, 
          badge: { count: 12, variant: 'default', position: 'top-right' },
          description: 'New messages'
        },
        { 
          label: 'Calendar', 
          icon: Calendar, 
          badge: { count: 5, variant: 'success', position: 'top-right' },
          description: 'Upcoming events'
        }
      ]
    },
    {
      category: 'Trading Interface',
      items: [
        { 
          label: 'Portfolio', 
          icon: PieChart, 
          badge: { count: 2, variant: 'warning', position: 'top-right' },
          description: 'Rebalancing alerts'
        },
        { 
          label: 'Orders', 
          icon: BarChart3, 
          badge: { count: 7, variant: 'default', position: 'top-right' },
          description: 'Active orders'
        },
        { 
          label: 'Alerts', 
          icon: Bell, 
          badge: { count: 4, variant: 'destructive', position: 'top-right' },
          description: 'Price alerts triggered'
        },
        { 
          label: 'Research', 
          icon: FileText, 
          badge: { count: 8, variant: 'success', position: 'top-right' },
          description: 'New reports available'
        }
      ]
    }
  ];

  const ContextualBadge = ({ badge }: { badge: any }) => (
    <div className="text-center space-y-2">
      <Badge className={badge.className}>
        {badge.label}
      </Badge>
      <div>
        <p className="text-sm font-medium font-display">{badge.label}</p>
        <p className="text-xs text-muted-foreground font-body">{badge.description}</p>
      </div>
    </div>
  );

  const SizeBadge = ({ badge }: { badge: any }) => (
    <div className="space-y-3">
      <div className="flex items-center space-x-3">
        <h3 className={`${badge.headingSize} font-semibold font-display`}>
          {badge.headingText}
        </h3>
        <Badge className={`${badge.className} bg-primary text-primary-foreground`}>
          New
        </Badge>
      </div>
      <div className="text-xs text-muted-foreground font-body">
        <p><strong>Size:</strong> {badge.label}</p>
        <p><strong>Usage:</strong> {badge.usage}</p>
        <p><strong>Classes:</strong> <code>{badge.className}</code></p>
      </div>
    </div>
  );

  const TradingBadgeGroup = ({ group }: { group: any }) => (
    <div className="space-y-3">
      <h4 className="font-semibold font-display">{group.category}</h4>
      <div className="flex flex-wrap gap-2">
        {group.badges.map((badge: any) => {
          const IconComponent = badge.icon;
          return (
            <Badge 
              key={badge.label} 
              variant={badge.variant as any}
              className="flex items-center space-x-1"
            >
              <IconComponent className="h-3 w-3" />
              <span>{badge.label}</span>
            </Badge>
          );
        })}
      </div>
    </div>
  );

  const ButtonWithCount = ({ button }: { button: any }) => {
    const IconComponent = button.icon;
    return (
      <Button variant="outline" className="relative">
        <IconComponent className="h-4 w-4 mr-2" />
        {button.label}
        <Badge 
          variant={button.variant as any}
          className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
        >
          {button.count}
        </Badge>
      </Button>
    );
  };

  const CornerBadgeItem = ({ item }: { item: any }) => {
    const IconComponent = item.icon;
    return (
      <div className="text-center space-y-3">
        <div className="relative inline-block">
          <Button variant="outline" size="lg" className="w-16 h-16 p-0">
            <IconComponent className="h-6 w-6" />
          </Button>
          <Badge 
            variant={item.badge.variant as any}
            className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center text-xs"
          >
            {item.badge.count}
          </Badge>
        </div>
        <div>
          <p className="text-sm font-medium font-display">{item.label}</p>
          <p className="text-xs text-muted-foreground font-body">{item.description}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Tag className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Badges</h1>
            <p className="text-muted-foreground font-body">Labels, tags, and status indicators for your interface</p>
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
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Tag className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Contextual</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Color-coded badges for different states and meanings
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Star className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Counts</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Numerical indicators for notifications and quantities
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Positioned</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Corner-positioned badges for buttons and icons
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contextual Badges */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Tag className="h-5 w-5 mr-2 text-primary" />
              Contextual Badge Variants
            </CardTitle>
            <CardDescription className="font-body">
              Semantic color variations using mTrade design system colors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {contextualBadges.map((badge) => (
                  <ContextualBadge key={badge.variant} badge={badge} />
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Implementation Examples</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h5 className="font-medium font-display">Basic Usage</h5>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <code className="text-sm font-mono block mb-3">
                        {`<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="outline">Outline</Badge>`}
                      </code>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground font-body">Standard badge variants</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(`<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Error</Badge>
<Badge variant="outline">Outline</Badge>`, 'basic-badges')}
                        >
                          {copiedCode === 'basic-badges' ? (
                            <CheckCircle className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-medium font-display">With Icons</h5>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <code className="text-sm font-mono block mb-3">
                        {`<Badge variant="success" className="flex items-center space-x-1">
  <CheckCircle className="h-3 w-3" />
  <span>Completed</span>
</Badge>`}
                      </code>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground font-body">Badge with icon</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(`<Badge variant="success" className="flex items-center space-x-1">
  <CheckCircle className="h-3 w-3" />
  <span>Completed</span>
</Badge>`, 'icon-badge')}
                        >
                          {copiedCode === 'icon-badge' ? (
                            <CheckCircle className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Size Variations */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Size Variations for Headings
            </CardTitle>
            <CardDescription className="font-body">
              Different badge sizes to complement various heading levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {sizeBadges.map((badge) => (
                <SizeBadge key={badge.size} badge={badge} />
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Size Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<!-- Extra Small Badge -->
<Badge className="text-xs px-2 py-0.5">XS Badge</Badge>

<!-- Small Badge (Default) -->
<Badge className="text-xs px-2.5 py-0.5">Small Badge</Badge>

<!-- Medium Badge -->
<Badge className="text-sm px-3 py-1">Medium Badge</Badge>

<!-- Large Badge -->
<Badge className="text-sm px-4 py-1.5">Large Badge</Badge>

<!-- Extra Large Badge -->
<Badge className="text-base px-5 py-2">XL Badge</Badge>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Custom badge sizes with padding and text adjustments</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<!-- Extra Small Badge -->
<Badge className="text-xs px-2 py-0.5">XS Badge</Badge>

<!-- Small Badge (Default) -->
<Badge className="text-xs px-2.5 py-0.5">Small Badge</Badge>

<!-- Medium Badge -->
<Badge className="text-sm px-3 py-1">Medium Badge</Badge>

<!-- Large Badge -->
<Badge className="text-sm px-4 py-1.5">Large Badge</Badge>

<!-- Extra Large Badge -->
<Badge className="text-base px-5 py-2">XL Badge</Badge>`, 'size-badges')}
                    >
                      {copiedCode === 'size-badges' ? (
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

      {/* Trading Context Badges */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <BarChart3 className="h-5 w-5 mr-2 text-primary" />
              Trading Context Examples
            </CardTitle>
            <CardDescription className="font-body">
              Financial and trading-specific badge implementations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {tradingBadges.map((group) => (
                <TradingBadgeGroup key={group.category} group={group} />
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Trading Interface Example</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="space-y-4">
                    {/* Stock List with Badges */}
                    <div className="space-y-3">
                      {[
                        { symbol: 'AAPL', name: 'Apple Inc.', price: '$150.25', status: 'Long', change: '+2.34%', tier: 'Premium' },
                        { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '$2,845.67', status: 'Short', change: '-0.53%', tier: 'Pro' },
                        { symbol: 'MSFT', name: 'Microsoft Corp.', price: '$342.89', status: 'Closed', change: '+1.68%', tier: 'Basic' },
                      ].map((stock) => (
                        <div key={stock.symbol} className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="font-semibold font-display">{stock.symbol}</span>
                                <Badge 
                                  variant={stock.status === 'Long' ? 'success' : stock.status === 'Short' ? 'destructive' : 'secondary'}
                                  className="text-xs"
                                >
                                  {stock.status}
                                </Badge>
                                <Badge 
                                  variant={stock.tier === 'Premium' ? 'default' : stock.tier === 'Pro' ? 'warning' : 'outline'}
                                  className="text-xs"
                                >
                                  {stock.tier}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground font-body">{stock.name}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold font-display">{stock.price}</p>
                            <p className={`text-sm ${stock.change.startsWith('+') ? 'text-success' : 'text-destructive'}`}>
                              {stock.change}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Market Status Bar */}
                    <div className="flex items-center justify-between p-4 bg-background border border-border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <span className="font-medium font-display">Market Status:</span>
                        <Badge variant="success" className="flex items-center space-x-1">
                          <Activity className="h-3 w-3" />
                          <span>Open</span>
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="warning" className="text-xs">Pre-Market</Badge>
                        <Badge variant="outline" className="text-xs">After Hours</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Count Badges in Buttons */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Bell className="h-5 w-5 mr-2 text-primary" />
              Count Badges in Buttons
            </CardTitle>
            <CardDescription className="font-body">
              Numerical indicators positioned within button components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {buttonCountExamples.map((category) => (
                <div key={category.category} className="space-y-4">
                  <h4 className="font-semibold font-display">{category.category}</h4>
                  <div className="flex flex-wrap gap-4">
                    {category.buttons.map((button) => (
                      <ButtonWithCount key={button.label} button={button} />
                    ))}
                  </div>
                </div>
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Button Count Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Button variant="outline" className="relative">
  <Mail className="h-4 w-4 mr-2" />
  Messages
  <Badge 
    variant="destructive"
    className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
  >
    5
  </Badge>
</Button>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Button with positioned count badge</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Button variant="outline" className="relative">
  <Mail className="h-4 w-4 mr-2" />
  Messages
  <Badge 
    variant="destructive"
    className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
  >
    5
  </Badge>
</Button>`, 'button-count')}
                    >
                      {copiedCode === 'button-count' ? (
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

      {/* Corner Positioned Badges */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Target className="h-5 w-5 mr-2 text-primary" />
              Corner Positioned Badges
            </CardTitle>
            <CardDescription className="font-body">
              Badges positioned at button corners for notifications and counts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {cornerBadgeExamples.map((category) => (
                <div key={category.category} className="space-y-4">
                  <h4 className="font-semibold font-display">{category.category}</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {category.items.map((item) => (
                      <CornerBadgeItem key={item.label} item={item} />
                    ))}
                  </div>
                </div>
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Corner Badge Implementation</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h5 className="font-medium font-display">Top-Right Position</h5>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <code className="text-sm font-mono block mb-3">
                        {`<div className="relative inline-block">
  <Button variant="outline" size="lg" className="w-16 h-16 p-0">
    <User className="h-6 w-6" />
  </Button>
  <Badge 
    variant="destructive"
    className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center text-xs"
  >
    3
  </Badge>
</div>`}
                      </code>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground font-body">Standard corner positioning</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(`<div className="relative inline-block">
  <Button variant="outline" size="lg" className="w-16 h-16 p-0">
    <User className="h-6 w-6" />
  </Button>
  <Badge 
    variant="destructive"
    className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center text-xs"
  >
    3
  </Badge>
</div>`, 'corner-badge')}
                        >
                          {copiedCode === 'corner-badge' ? (
                            <CheckCircle className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-medium font-display">Alternative Positions</h5>
                    <div className="p-4 bg-muted/30 rounded-lg">
                      <code className="text-sm font-mono block mb-3">
                        {`<!-- Top-Left -->
<Badge className="absolute -top-2 -left-2">5</Badge>

<!-- Bottom-Right -->
<Badge className="absolute -bottom-2 -right-2">12</Badge>

<!-- Bottom-Left -->
<Badge className="absolute -bottom-2 -left-2">3</Badge>`}
                      </code>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground font-body">Different corner positions</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(`<!-- Top-Left -->
<Badge className="absolute -top-2 -left-2">5</Badge>

<!-- Bottom-Right -->
<Badge className="absolute -bottom-2 -right-2">12</Badge>

<!-- Bottom-Left -->
<Badge className="absolute -bottom-2 -left-2">3</Badge>`, 'position-variants')}
                        >
                          {copiedCode === 'position-variants' ? (
                            <CheckCircle className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Trading Dashboard Example</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center space-y-3">
                      <div className="relative inline-block">
                        <Button variant="outline" size="lg" className="w-20 h-20 p-0 flex-col space-y-1">
                          <PieChart className="h-6 w-6" />
                          <span className="text-xs">Portfolio</span>
                        </Button>
                        <Badge 
                          variant="warning"
                          className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center text-xs"
                        >
                          2
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-body">Rebalancing alerts</p>
                    </div>

                    <div className="text-center space-y-3">
                      <div className="relative inline-block">
                        <Button variant="outline" size="lg" className="w-20 h-20 p-0 flex-col space-y-1">
                          <BarChart3 className="h-6 w-6" />
                          <span className="text-xs">Orders</span>
                        </Button>
                        <Badge 
                          variant="default"
                          className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center text-xs"
                        >
                          7
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-body">Active orders</p>
                    </div>

                    <div className="text-center space-y-3">
                      <div className="relative inline-block">
                        <Button variant="outline" size="lg" className="w-20 h-20 p-0 flex-col space-y-1">
                          <Bell className="h-6 w-6" />
                          <span className="text-xs">Alerts</span>
                        </Button>
                        <Badge 
                          variant="destructive"
                          className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center text-xs"
                        >
                          4
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-body">Price alerts</p>
                    </div>

                    <div className="text-center space-y-3">
                      <div className="relative inline-block">
                        <Button variant="outline" size="lg" className="w-20 h-20 p-0 flex-col space-y-1">
                          <FileText className="h-6 w-6" />
                          <span className="text-xs">Reports</span>
                        </Button>
                        <Badge 
                          variant="success"
                          className="absolute -top-2 -right-2 h-6 w-6 p-0 flex items-center justify-center text-xs"
                        >
                          8
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground font-body">New reports</p>
                    </div>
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
              <CheckCircle className="h-5 w-5 mr-2 text-primary" />
              Best Practices
            </CardTitle>
            <CardDescription className="font-body">
              Guidelines for effective badge design and implementation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use semantic colors to convey meaning (success, warning, error)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Keep text concise - single words or short phrases work best</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Ensure sufficient contrast for accessibility</span>
                  </li>
                  
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Size badges appropriately for their context</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent styling across your application</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Usage Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use count badges for quantities and notifications</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Position corner badges consistently (usually top-right)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Consider badge hierarchy - don't overuse them</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Update counts in real-time when possible</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear actions to address badge notifications</span>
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
                    <h5 className="font-medium font-display">Profit Indicators</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use green/success colors</li>
                    <li>• Show percentage gains</li>
                    <li>• Include profit amounts</li>
                    <li>• Position prominently</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingDown className="h-5 w-5 text-destructive" />
                    <h5 className="font-medium font-display">Loss Indicators</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use red/destructive colors</li>
                    <li>• Show loss percentages</li>
                    <li>• Include stop-loss triggers</li>
                    <li>• Provide risk warnings</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Status Badges</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Clear position status</li>
                    <li>• Order type indicators</li>
                    <li>• Account tier badges</li>
                    <li>• Market status updates</li>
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