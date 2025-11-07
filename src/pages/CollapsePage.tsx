import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { 
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Plus,
  Minus,
  Copy,
  CheckCircle,
  Eye,
  FileText,
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Settings,
  User,
  Shield,
  Lock,
  Bell,
  Calendar,
  Clock,
  Info,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  Search,
  Filter,
  SortAsc,
  SortDesc,
  Zap,
  Target,
  Activity,
  PieChart,
  LineChart,
  CreditCard,
  Wallet,
  Globe,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Edit,
  MoreHorizontal
} from 'lucide-react';
import { useState } from 'react';

export function CollapsePage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [expandedFAQs, setExpandedFAQs] = useState<string[]>(['item-1']);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // FAQ data for accordion examples
  const faqData = [
    {
      id: 'item-1',
      question: 'What is the minimum deposit to open an account?',
      answer: 'The minimum deposit to open a standard trading account is $1,000. For premium accounts with additional features and lower fees, the minimum deposit is $10,000. There are no monthly maintenance fees for either account type.'
    },
    {
      id: 'item-2',
      question: 'How are trading fees calculated?',
      answer: 'Trading fees are calculated based on your account tier and trading volume. Standard accounts have a fee of 0.25% per trade, while premium accounts start at 0.15%. High-volume traders can qualify for additional discounts. Options contracts have additional per-contract fees.'
    },
    {
      id: 'item-3',
      question: 'What trading hours are supported?',
      answer: 'Our platform supports trading during regular market hours (9:30 AM - 4:00 PM EST) for US markets. We also offer extended hours trading from 7:00 AM to 8:00 PM EST. International markets are supported according to their local trading hours.'
    },
    {
      id: 'item-4',
      question: 'How do I withdraw funds from my account?',
      answer: 'You can withdraw funds through the "Banking" section of your account. Standard ACH transfers are free and typically take 1-3 business days. Wire transfers are available for a $25 fee and usually complete within 1 business day. International withdrawals may take 3-5 business days.'
    },
    {
      id: 'item-5',
      question: 'What security measures are in place to protect my account?',
      answer: 'We implement multiple security measures including 256-bit encryption, two-factor authentication, biometric login options, and continuous monitoring for suspicious activities. All accounts are also protected by SIPC insurance up to $500,000.'
    }
  ];

  // Trading-specific collapsible content
  const tradingData = [
    {
      title: 'Market Overview',
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground font-body">S&P 500</p>
              <div className="flex items-center space-x-2">
                <p className="font-semibold font-display">4,587.64</p>
                <span className="text-sm text-success">+0.75%</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">NASDAQ</p>
              <div className="flex items-center space-x-2">
                <p className="font-semibold font-display">14,346.02</p>
                <span className="text-sm text-success">+1.13%</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">DOW</p>
              <div className="flex items-center space-x-2">
                <p className="font-semibold font-display">34,945.47</p>
                <span className="text-sm text-success">+0.52%</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">VIX</p>
              <div className="flex items-center space-x-2">
                <p className="font-semibold font-display">18.56</p>
                <span className="text-sm text-destructive">-5.23%</span>
              </div>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full">
            <ExternalLink className="h-4 w-4 mr-2" />
            View Detailed Market Data
          </Button>
        </div>
      )
    },
    {
      title: 'Top Gainers',
      icon: TrendingUp,
      content: (
        <div className="space-y-3">
          {[
            { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '$456.78', change: '+5.41%' },
            { symbol: 'AAPL', name: 'Apple Inc.', price: '$150.25', change: '+1.58%' },
            { symbol: 'MSFT', name: 'Microsoft Corp.', price: '$342.89', change: '+1.68%' }
          ].map((stock) => (
            <div key={stock.symbol} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <p className="font-medium font-display">{stock.symbol}</p>
                <p className="text-xs text-muted-foreground font-body">{stock.name}</p>
              </div>
              <div className="text-right">
                <p className="font-medium font-mono">{stock.price}</p>
                <p className="text-xs text-success">{stock.change}</p>
              </div>
            </div>
          ))}
          <Button variant="outline" size="sm" className="w-full">
            <ArrowRight className="h-4 w-4 mr-2" />
            View All Gainers
          </Button>
        </div>
      )
    },
    {
      title: 'Top Losers',
      icon: TrendingDown,
      content: (
        <div className="space-y-3">
          {[
            { symbol: 'TSLA', name: 'Tesla Inc.', price: '$245.67', change: '-4.82%' },
            { symbol: 'META', name: 'Meta Platforms Inc.', price: '$298.45', change: '-2.85%' },
            { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '$2,845.67', change: '-0.53%' }
          ].map((stock) => (
            <div key={stock.symbol} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <p className="font-medium font-display">{stock.symbol}</p>
                <p className="text-xs text-muted-foreground font-body">{stock.name}</p>
              </div>
              <div className="text-right">
                <p className="font-medium font-mono">{stock.price}</p>
                <p className="text-xs text-destructive">{stock.change}</p>
              </div>
            </div>
          ))}
          <Button variant="outline" size="sm" className="w-full">
            <ArrowRight className="h-4 w-4 mr-2" />
            View All Losers
          </Button>
        </div>
      )
    }
  ];

  // Account settings sections
  const accountSettings = [
    {
      id: 'personal',
      title: 'Personal Information',
      icon: User,
      content: (
        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground font-body">Full Name</p>
              <p className="font-medium font-display">John Trader</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">Email</p>
              <p className="font-medium font-display">john@example.com</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">Phone</p>
              <p className="font-medium font-display">+1 (555) 123-4567</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-body">Date of Birth</p>
              <p className="font-medium font-display">January 15, 1985</p>
            </div>
          </div>
          <Button size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit Personal Information
          </Button>
        </div>
      )
    },
    {
      id: 'security',
      title: 'Security Settings',
      icon: Shield,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Lock className="h-4 w-4 text-primary" />
                <p className="font-medium font-display">Two-Factor Authentication</p>
              </div>
              <Badge variant="success">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-primary" />
                <p className="font-medium font-display">Login Notifications</p>
              </div>
              <Badge variant="success">Enabled</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bell className="h-4 w-4 text-primary" />
                <p className="font-medium font-display">Unusual Activity Alerts</p>
              </div>
              <Badge variant="success">Enabled</Badge>
            </div>
          </div>
          <Button size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Manage Security Settings
          </Button>
        </div>
      )
    },
    {
      id: 'payment',
      title: 'Payment Methods',
      icon: CreditCard,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <CreditCard className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium font-display">•••• •••• •••• 4567</p>
                  <p className="text-xs text-muted-foreground font-body">Expires 05/25</p>
                </div>
              </div>
              <Badge>Default</Badge>
            </div>
            <div className="flex items-center justify-between p-3 border border-border rounded-lg">
              <div className="flex items-center space-x-3">
                <Wallet className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium font-display">Bank Account (ACH)</p>
                  <p className="text-xs text-muted-foreground font-body">•••• 7890</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Payment Method
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <ChevronDown className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Collapse & Accordion</h1>
            <p className="text-muted-foreground font-body">Expandable content sections for organizing information</p>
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
                  <ChevronDown className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Collapsible</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Simple expandable sections with toggle functionality
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Accordion</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Multiple collapsible sections with single or multiple expansion
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <HelpCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">FAQ</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Organized Q&A sections with expandable answers
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Basic Collapsible */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ChevronDown className="h-5 w-5 mr-2 text-primary" />
              Basic Collapsible
            </CardTitle>
            <CardDescription className="font-body">
              Simple expandable content sections with toggle functionality
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Simple Collapsible */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Simple Collapsible</h4>
                <Collapsible
                  open={isOpen}
                  onOpenChange={setIsOpen}
                  className="border border-border rounded-lg"
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center justify-between w-full p-4 rounded-none"
                    >
                      <div className="flex items-center space-x-2">
                        <Info className="h-5 w-5 text-primary" />
                        <span className="font-medium font-display">Important Information</span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 border-t border-border bg-muted/30">
                    <p className="text-sm text-muted-foreground font-body">
                      This platform provides access to financial markets and trading instruments. 
                      Trading involves significant risk and is not suitable for all investors. 
                      Please ensure you fully understand the risks before trading.
                    </p>
                    <Button size="sm" className="mt-3">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Learn More About Risks
                    </Button>
                  </CollapsibleContent>
                </Collapsible>
              </div>

              {/* Collapsible with Icon Change */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Collapsible with Icon Change</h4>
                <Collapsible
                  open={isOpen2}
                  onOpenChange={setIsOpen2}
                  className="border border-border rounded-lg"
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center justify-between w-full p-4 rounded-none"
                    >
                      <div className="flex items-center space-x-2">
                        <Settings className="h-5 w-5 text-primary" />
                        <span className="font-medium font-display">Advanced Settings</span>
                      </div>
                      {isOpen2 ? (
                        <Minus className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Plus className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 border-t border-border bg-muted/30">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Bell className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium font-display">Price Alerts</span>
                        </div>
                        <Button variant="outline" size="sm">Configure</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Target className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium font-display">Trading Preferences</span>
                        </div>
                        <Button variant="outline" size="sm">Configure</Button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium font-display">Risk Management</span>
                        </div>
                        <Button variant="outline" size="sm">Configure</Button>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </div>

              {/* Collapsible with Badge */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Collapsible with Badge</h4>
                <Collapsible
                  open={isOpen3}
                  onOpenChange={setIsOpen3}
                  className="border border-border rounded-lg"
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center justify-between w-full p-4 rounded-none"
                    >
                      <div className="flex items-center space-x-2">
                        <Bell className="h-5 w-5 text-primary" />
                        <span className="font-medium font-display">Notifications</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="warning">3 New</Badge>
                        {isOpen3 ? (
                          <ChevronUp className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 border-t border-border bg-muted/30">
                    <div className="space-y-3">
                      {[
                        { title: 'Price Alert', message: 'AAPL has reached your target price of $150.00', time: '2 min ago', icon: Target, color: 'text-primary' },
                        { title: 'Order Executed', message: 'Your buy order for 100 shares of MSFT has been filled', time: '15 min ago', icon: CheckCircle, color: 'text-success' },
                        { title: 'Risk Alert', message: 'High volatility detected in your portfolio', time: '2 hours ago', icon: AlertTriangle, color: 'text-warning' }
                      ].map((notification, index) => {
                        const IconComponent = notification.icon;
                        return (
                          <div key={index} className="flex items-center space-x-3 p-3 bg-background rounded-lg border border-border">
                            <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-full">
                              <IconComponent className={`h-4 w-4 ${notification.color}`} />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium font-display">{notification.title}</p>
                              <p className="text-xs text-muted-foreground font-body">{notification.message}</p>
                            </div>
                            <p className="text-xs text-muted-foreground font-body">{notification.time}</p>
                          </div>
                        );
                      })}
                    </div>
                    <Button size="sm" className="mt-3 w-full">
                      View All Notifications
                    </Button>
                  </CollapsibleContent>
                </Collapsible>
              </div>

              {/* Implementation Code */}
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Collapsible Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const [isOpen, setIsOpen] = useState(false);

<Collapsible
  open={isOpen}
  onOpenChange={setIsOpen}
  className="border border-border rounded-lg"
>
  <CollapsibleTrigger asChild>
    <Button
      variant="ghost"
      className="flex items-center justify-between w-full p-4 rounded-none"
    >
      <div className="flex items-center space-x-2">
        <Info className="h-5 w-5 text-primary" />
        <span className="font-medium">Important Information</span>
      </div>
      {isOpen ? (
        <ChevronUp className="h-4 w-4 text-muted-foreground" />
      ) : (
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      )}
    </Button>
  </CollapsibleTrigger>
  <CollapsibleContent className="p-4 border-t border-border bg-muted/30">
    <p className="text-sm text-muted-foreground">
      Content goes here...
    </p>
  </CollapsibleContent>
</Collapsible>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic collapsible with state management and icon change</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const [isOpen, setIsOpen] = useState(false);

<Collapsible
  open={isOpen}
  onOpenChange={setIsOpen}
  className="border border-border rounded-lg"
>
  <CollapsibleTrigger asChild>
    <Button
      variant="ghost"
      className="flex items-center justify-between w-full p-4 rounded-none"
    >
      <div className="flex items-center space-x-2">
        <Info className="h-5 w-5 text-primary" />
        <span className="font-medium">Important Information</span>
      </div>
      {isOpen ? (
        <ChevronUp className="h-4 w-4 text-muted-foreground" />
      ) : (
        <ChevronDown className="h-4 w-4 text-muted-foreground" />
      )}
    </Button>
  </CollapsibleTrigger>
  <CollapsibleContent className="p-4 border-t border-border bg-muted/30">
    <p className="text-sm text-muted-foreground">
      Content goes here...
    </p>
  </CollapsibleContent>
</Collapsible>`, 'collapsible-code')}
                    >
                      {copiedCode === 'collapsible-code' ? (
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

      {/* Accordion */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Accordion
            </CardTitle>
            <CardDescription className="font-body">
              Multiple collapsible sections with single or multiple expansion
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Basic Accordion */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Basic Accordion (Single Expansion)</h4>
                <Accordion type="single" collapsible className="border border-border rounded-lg">
                  <AccordionItem value="item-1" className="border-b border-border last:border-0">
                    <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
                      <div className="flex items-center space-x-2">
                        <User className="h-5 w-5 text-primary" />
                        <span className="font-medium font-display">Account Information</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 py-3 bg-muted/30">
                      <div className="space-y-3">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Account Number</p>
                            <p className="font-medium font-display">TR-12345678</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Account Type</p>
                            <p className="font-medium font-display">Individual Margin</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Opening Date</p>
                            <p className="font-medium font-display">January 15, 2023</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Status</p>
                            <Badge variant="success">Active</Badge>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2" className="border-b border-border last:border-0">
                    <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
                      <div className="flex items-center space-x-2">
                        <Wallet className="h-5 w-5 text-primary" />
                        <span className="font-medium font-display">Balance & Funds</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 py-3 bg-muted/30">
                      <div className="space-y-3">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Cash Balance</p>
                            <p className="font-medium font-display">$12,345.67</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Margin Available</p>
                            <p className="font-medium font-display">$24,691.34</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Buying Power</p>
                            <p className="font-medium font-display">$37,037.01</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground font-body">Maintenance Margin</p>
                            <p className="font-medium font-display">$5,000.00</p>
                          </div>
                        </div>
                        <Button size="sm" className="mt-2">
                          <DollarSign className="h-4 w-4 mr-2" />
                          Deposit Funds
                        </Button>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3" className="border-b border-border last:border-0">
                    <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
                      <div className="flex items-center space-x-2">
                        <Settings className="h-5 w-5 text-primary" />
                        <span className="font-medium font-display">Account Settings</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 py-3 bg-muted/30">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Bell className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium font-display">Notifications</span>
                          </div>
                          <Button variant="outline" size="sm">Manage</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Shield className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium font-display">Security</span>
                          </div>
                          <Button variant="outline" size="sm">Manage</Button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <CreditCard className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium font-display">Payment Methods</span>
                          </div>
                          <Button variant="outline" size="sm">Manage</Button>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              {/* Multiple Expansion Accordion */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Multiple Expansion Accordion</h4>
                <Accordion type="multiple" className="border border-border rounded-lg">
                  {tradingData.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <AccordionItem 
                        key={index} 
                        value={`item-${index}`}
                        className="border-b border-border last:border-0"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
                          <div className="flex items-center space-x-2">
                            <IconComponent className="h-5 w-5 text-primary" />
                            <span className="font-medium font-display">{item.title}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 py-3 bg-muted/30">
                          {item.content}
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </div>

              {/* Implementation Code */}
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Accordion Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Single expansion accordion (only one item open at a time)
<Accordion type="single" collapsible className="border border-border rounded-lg">
  <AccordionItem value="item-1" className="border-b border-border last:border-0">
    <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
      <div className="flex items-center space-x-2">
        <User className="h-5 w-5 text-primary" />
        <span className="font-medium">Account Information</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="px-4 py-3 bg-muted/30">
      Content goes here...
    </AccordionContent>
  </AccordionItem>
</Accordion>

// Multiple expansion accordion (multiple items can be open)
<Accordion type="multiple" className="border border-border rounded-lg">
  <AccordionItem value="item-1">...</AccordionItem>
  <AccordionItem value="item-2">...</AccordionItem>
</Accordion>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Single and multiple expansion accordion implementations</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Single expansion accordion (only one item open at a time)
<Accordion type="single" collapsible className="border border-border rounded-lg">
  <AccordionItem value="item-1" className="border-b border-border last:border-0">
    <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
      <div className="flex items-center space-x-2">
        <User className="h-5 w-5 text-primary" />
        <span className="font-medium">Account Information</span>
      </div>
    </AccordionTrigger>
    <AccordionContent className="px-4 py-3 bg-muted/30">
      Content goes here...
    </AccordionContent>
  </AccordionItem>
</Accordion>

// Multiple expansion accordion (multiple items can be open)
<Accordion type="multiple" className="border border-border rounded-lg">
  <AccordionItem value="item-1">...</AccordionItem>
  <AccordionItem value="item-2">...</AccordionItem>
</Accordion>`, 'accordion-code')}
                    >
                      {copiedCode === 'accordion-code' ? (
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

      {/* FAQ Accordion */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <HelpCircle className="h-5 w-5 mr-2 text-primary" />
              FAQ Accordion
            </CardTitle>
            <CardDescription className="font-body">
              Frequently asked questions with expandable answers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* FAQ Accordion */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Trading FAQ</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold font-display mb-2">Frequently Asked Questions</h3>
                    <p className="text-muted-foreground font-body">
                      Find answers to common questions about our trading platform
                    </p>
                  </div>
                  <Accordion 
                    type="multiple" 
                    value={expandedFAQs}
                    onValueChange={setExpandedFAQs}
                    className="space-y-3"
                  >
                    {faqData.map((faq) => (
                      <AccordionItem 
                        key={faq.id} 
                        value={faq.id}
                        className="border border-border rounded-lg overflow-hidden"
                      >
                        <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
                          <div className="flex items-center space-x-2 text-left">
                            <span className="font-medium font-display">{faq.question}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 py-3 bg-muted/30 border-t border-border">
                          <p className="text-muted-foreground font-body">{faq.answer}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                  <div className="text-center mt-6">
                    <p className="text-sm text-muted-foreground font-body mb-3">
                      Can't find what you're looking for?
                    </p>
                    <Button>
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Contact Support
                    </Button>
                  </div>
                </div>
              </div>

              {/* Account Settings Accordion */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Account Settings Accordion</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <Accordion type="single" collapsible className="w-full">
                    {accountSettings.map((section) => {
                      const IconComponent = section.icon;
                      return (
                        <AccordionItem 
                          key={section.id} 
                          value={section.id}
                          className="border-b border-border last:border-0"
                        >
                          <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
                            <div className="flex items-center space-x-2">
                              <IconComponent className="h-5 w-5 text-primary" />
                              <span className="font-medium font-display">{section.title}</span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4 py-3 bg-muted/30">
                            {section.content}
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </div>
              </div>

              {/* Implementation Code */}
              <div className="space-y-4">
                <h4 className="font-semibold font-display">FAQ Accordion Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const faqData = [
  {
    id: 'item-1',
    question: 'What is the minimum deposit to open an account?',
    answer: 'The minimum deposit to open a standard trading account is $1,000.'
  },
  {
    id: 'item-2',
    question: 'How are trading fees calculated?',
    answer: 'Trading fees are calculated based on your account tier and trading volume.'
  }
];

const [expandedFAQs, setExpandedFAQs] = useState(['item-1']);

<Accordion 
  type="multiple" 
  value={expandedFAQs}
  onValueChange={setExpandedFAQs}
  className="space-y-3"
>
  {faqData.map((faq) => (
    <AccordionItem 
      key={faq.id} 
      value={faq.id}
      className="border border-border rounded-lg overflow-hidden"
    >
      <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
        <div className="flex items-center space-x-2 text-left">
          <span className="font-medium">{faq.question}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 py-3 bg-muted/30 border-t border-border">
        <p className="text-muted-foreground">{faq.answer}</p>
      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">FAQ accordion with multiple expansion and state management</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const faqData = [
  {
    id: 'item-1',
    question: 'What is the minimum deposit to open an account?',
    answer: 'The minimum deposit to open a standard trading account is $1,000.'
  },
  {
    id: 'item-2',
    question: 'How are trading fees calculated?',
    answer: 'Trading fees are calculated based on your account tier and trading volume.'
  }
];

const [expandedFAQs, setExpandedFAQs] = useState(['item-1']);

<Accordion 
  type="multiple" 
  value={expandedFAQs}
  onValueChange={setExpandedFAQs}
  className="space-y-3"
>
  {faqData.map((faq) => (
    <AccordionItem 
      key={faq.id} 
      value={faq.id}
      className="border border-border rounded-lg overflow-hidden"
    >
      <AccordionTrigger className="px-4 py-3 hover:bg-muted/30">
        <div className="flex items-center space-x-2 text-left">
          <span className="font-medium">{faq.question}</span>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 py-3 bg-muted/30 border-t border-border">
        <p className="text-muted-foreground">{faq.answer}</p>
      </AccordionContent>
    </AccordionItem>
  ))}
</Accordion>`, 'faq-accordion-code')}
                    >
                      {copiedCode === 'faq-accordion-code' ? (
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
              Guidelines for effective collapsible and accordion design
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use clear, descriptive headers for each section</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include visual indicators for expand/collapse state</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide sufficient padding for content readability</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use subtle background color changes for expanded sections</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Group related content into logical sections</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Interaction Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Support keyboard navigation (Tab, Enter, Space)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide smooth animations for expand/collapse</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Ensure the entire header is clickable, not just the icon</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Maintain state when navigating between pages</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Consider auto-expanding based on user context</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading-Specific Considerations</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Market Data</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Group data by market or sector</li>
                    <li>• Show summary data in headers</li>
                    <li>• Include visual indicators for trends</li>
                    <li>• Provide refresh options for real-time data</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Settings className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Account Settings</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Organize settings by category</li>
                    <li>• Show current setting values in headers</li>
                    <li>• Include quick actions within sections</li>
                    <li>• Provide clear save/cancel options</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <HelpCircle className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Help & Support</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Group FAQs by topic</li>
                    <li>• Use clear, concise questions</li>
                    <li>• Provide comprehensive answers</li>
                    <li>• Include contact options for further help</li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold font-display text-blue-900">Accessibility Considerations</h4>
              </div>
              <ul className="text-sm text-blue-800 font-body space-y-2">
                <li>• Use proper ARIA attributes for screen readers</li>
                <li>• Ensure keyboard navigation works correctly</li>
                <li>• Provide sufficient color contrast for all text</li>
                <li>• Use semantic HTML elements for structure</li>
                <li>• Ensure focus states are clearly visible</li>
                <li>• Consider users with motion sensitivity when implementing animations</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}