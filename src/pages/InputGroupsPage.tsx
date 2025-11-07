import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { 
  Layers,
  Search,
  DollarSign,
  Calendar,
  Clock,
  Mail,
  Phone,
  User,
  Lock,
  Eye,
  EyeOff,
  Copy,
  CheckCircle,
  Settings,
  Filter,
  Download,
  Upload,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  ChevronDown,
  MapPin,
  Globe,
  CreditCard,
  Percent,
  Hash,
  AtSign,
  FileText,
  Image,
  Video,
  Music,
  Paperclip,
  Send,
  MessageSquare,
  Bell,
  Star,
  Heart,
  Bookmark,
  Tag,
  Link,
  ExternalLink,
  RefreshCw,
  MoreHorizontal,
  CheckCircle2,
  AlertCircle,
  Info,
  HelpCircle,
  TrendingUp
} from 'lucide-react';
import { useState } from 'react';

export function InputGroupsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('credit');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [notifications, setNotifications] = useState(true);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Input group examples organized by add-on type
  const inputGroupExamples = [
    {
      category: 'Button Add-ons',
      description: 'Input fields with integrated button elements for actions',
      examples: [
        {
          name: 'Search with Button',
          description: 'Search input with action button',
          component: (
            <div className="flex w-full max-w-sm items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search stocks..." className="pl-10" />
              </div>
              <Button type="submit">Search</Button>
            </div>
          ),
          code: `<div className="flex w-full max-w-sm items-center space-x-2">
  <div className="relative flex-1">
    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
    <Input placeholder="Search stocks..." className="pl-10" />
  </div>
  <Button type="submit">Search</Button>
</div>`
        },
        {
          name: 'Copy to Clipboard',
          description: 'Input with copy button add-on',
          component: (
            <div className="flex w-full max-w-sm">
              <Input 
                value="https://app.mtrade.com/portfolio/abc123" 
                readOnly 
                className="rounded-r-none border-r-0"
              />
              <Button variant="outline" className="rounded-l-none border-l-0">
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          ),
          code: `<div className="flex w-full max-w-sm">
  <Input 
    value="https://app.mtrade.com/portfolio/abc123" 
    readOnly 
    className="rounded-r-none border-r-0"
  />
  <Button variant="outline" className="rounded-l-none border-l-0">
    <Copy className="h-4 w-4" />
  </Button>
</div>`
        },
        {
          name: 'Password Toggle',
          description: 'Password input with visibility toggle',
          component: (
            <div className="relative w-full max-w-sm">
              <Input 
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
          ),
          code: `const [showPassword, setShowPassword] = useState(false);

<div className="relative w-full max-w-sm">
  <Input 
    type={showPassword ? "text" : "password"}
    placeholder="Enter password"
    className="pr-10"
  />
  <Button
    type="button"
    variant="ghost"
    size="sm"
    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? (
      <EyeOff className="h-4 w-4 text-muted-foreground" />
    ) : (
      <Eye className="h-4 w-4 text-muted-foreground" />
    )}
  </Button>
</div>`
        },
        {
          name: 'Multiple Actions',
          description: 'Input with multiple action buttons',
          component: (
            <div className="flex w-full max-w-md">
              <Input 
                placeholder="Enter trade amount"
                className="rounded-r-none border-r-0"
              />
              <Button variant="outline" className="rounded-none border-r-0 border-l-0">
                <RefreshCw className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="rounded-none border-r-0 border-l-0">
                <Settings className="h-4 w-4" />
              </Button>
              <Button className="rounded-l-none border-l-0">
                Execute
              </Button>
            </div>
          ),
          code: `<div className="flex w-full max-w-md">
  <Input 
    placeholder="Enter trade amount"
    className="rounded-r-none border-r-0"
  />
  <Button variant="outline" className="rounded-none border-r-0 border-l-0">
    <RefreshCw className="h-4 w-4" />
  </Button>
  <Button variant="outline" className="rounded-none border-r-0 border-l-0">
    <Settings className="h-4 w-4" />
  </Button>
  <Button className="rounded-l-none border-l-0">
    Execute
  </Button>
</div>`
        }
      ]
    },
    {
      category: 'Select Add-ons',
      description: 'Input fields combined with dropdown selectors',
      examples: [
        {
          name: 'Currency Input',
          description: 'Amount input with currency selector',
          component: (
            <div className="flex w-full max-w-sm">
              <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                <SelectTrigger className="w-20 rounded-r-none border-r-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                  <SelectItem value="JPY">JPY</SelectItem>
                </SelectContent>
              </Select>
              <Input 
                type="number"
                placeholder="0.00"
                className="rounded-l-none border-l-0"
              />
            </div>
          ),
          code: `<div className="flex w-full max-w-sm">
  <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
    <SelectTrigger className="w-20 rounded-r-none border-r-0">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="USD">USD</SelectItem>
      <SelectItem value="EUR">EUR</SelectItem>
      <SelectItem value="GBP">GBP</SelectItem>
      <SelectItem value="JPY">JPY</SelectItem>
    </SelectContent>
  </Select>
  <Input 
    type="number"
    placeholder="0.00"
    className="rounded-l-none border-l-0"
  />
</div>`
        },
        {
          name: 'Order Type with Quantity',
          description: 'Trading order input with type selector',
          component: (
            <div className="flex w-full max-w-md">
              <Input 
                type="number"
                placeholder="Quantity"
                className="rounded-r-none border-r-0"
              />
              <Select defaultValue="market">
                <SelectTrigger className="w-32 rounded-none border-r-0 border-l-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="market">Market</SelectItem>
                  <SelectItem value="limit">Limit</SelectItem>
                  <SelectItem value="stop">Stop</SelectItem>
                  <SelectItem value="stop-limit">Stop Limit</SelectItem>
                </SelectContent>
              </Select>
              <Button className="rounded-l-none border-l-0">
                Place Order
              </Button>
            </div>
          ),
          code: `<div className="flex w-full max-w-md">
  <Input 
    type="number"
    placeholder="Quantity"
    className="rounded-r-none border-r-0"
  />
  <Select defaultValue="market">
    <SelectTrigger className="w-32 rounded-none border-r-0 border-l-0">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="market">Market</SelectItem>
      <SelectItem value="limit">Limit</SelectItem>
      <SelectItem value="stop">Stop</SelectItem>
      <SelectItem value="stop-limit">Stop Limit</SelectItem>
    </SelectContent>
  </Select>
  <Button className="rounded-l-none border-l-0">
    Place Order
  </Button>
</div>`
        },
        {
          name: 'Search with Category',
          description: 'Search input with category filter',
          component: (
            <div className="flex w-full max-w-md">
              <Select defaultValue="all">
                <SelectTrigger className="w-32 rounded-r-none border-r-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="stocks">Stocks</SelectItem>
                  <SelectItem value="etfs">ETFs</SelectItem>
                  <SelectItem value="options">Options</SelectItem>
                  <SelectItem value="crypto">Crypto</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search securities..."
                  className="pl-10 rounded-l-none border-l-0"
                />
              </div>
            </div>
          ),
          code: `<div className="flex w-full max-w-md">
  <Select defaultValue="all">
    <SelectTrigger className="w-32 rounded-r-none border-r-0">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="stocks">Stocks</SelectItem>
      <SelectItem value="etfs">ETFs</SelectItem>
      <SelectItem value="options">Options</SelectItem>
      <SelectItem value="crypto">Crypto</SelectItem>
    </SelectContent>
  </Select>
  <div className="relative flex-1">
    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
    <Input 
      placeholder="Search securities..."
      className="pl-10 rounded-l-none border-l-0"
    />
  </div>
</div>`
        }
      ]
    },
    {
      category: 'Icon Add-ons',
      description: 'Input fields with icon prefixes and suffixes',
      examples: [
        {
          name: 'Email Input',
          description: 'Email field with mail icon prefix',
          component: (
            <div className="relative w-full max-w-sm">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                type="email"
                placeholder="Enter email address"
                className="pl-10"
              />
            </div>
          ),
          code: `<div className="relative w-full max-w-sm">
  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
  <Input 
    type="email"
    placeholder="Enter email address"
    className="pl-10"
  />
</div>`
        },
        {
          name: 'Phone Number',
          description: 'Phone input with phone icon',
          component: (
            <div className="relative w-full max-w-sm">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                type="tel"
                placeholder="+1 (555) 123-4567"
                className="pl-10"
              />
            </div>
          ),
          code: `<div className="relative w-full max-w-sm">
  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
  <Input 
    type="tel"
    placeholder="+1 (555) 123-4567"
    className="pl-10"
  />
</div>`
        },
        {
          name: 'Price Input',
          description: 'Price field with dollar sign prefix',
          component: (
            <div className="relative w-full max-w-sm">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                type="number"
                placeholder="0.00"
                className="pl-10"
              />
            </div>
          ),
          code: `<div className="relative w-full max-w-sm">
  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
  <Input 
    type="number"
    placeholder="0.00"
    className="pl-10"
  />
</div>`
        },
        {
          name: 'Percentage Input',
          description: 'Percentage field with percent suffix',
          component: (
            <div className="relative w-full max-w-sm">
              <Input 
                type="number"
                placeholder="0.00"
                className="pr-10"
              />
              <Percent className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          ),
          code: `<div className="relative w-full max-w-sm">
  <Input 
    type="number"
    placeholder="0.00"
    className="pr-10"
  />
  <Percent className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
</div>`
        }
      ]
    },
    {
      category: 'Text Add-ons',
      description: 'Input fields with text prefixes and suffixes',
      examples: [
        {
          name: 'Website URL',
          description: 'URL input with protocol prefix',
          component: (
            <div className="flex w-full max-w-sm">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                https://
              </span>
              <Input 
                placeholder="example.com"
                className="rounded-l-none border-l-0"
              />
            </div>
          ),
          code: `<div className="flex w-full max-w-sm">
  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
    https://
  </span>
  <Input 
    placeholder="example.com"
    className="rounded-l-none border-l-0"
  />
</div>`
        },
        {
          name: 'Username Input',
          description: 'Username with @ prefix',
          component: (
            <div className="flex w-full max-w-sm">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                @
              </span>
              <Input 
                placeholder="username"
                className="rounded-l-none border-l-0"
              />
            </div>
          ),
          code: `<div className="flex w-full max-w-sm">
  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
    @
  </span>
  <Input 
    placeholder="username"
    className="rounded-l-none border-l-0"
  />
</div>`
        },
        {
          name: 'Domain Email',
          description: 'Email input with domain suffix',
          component: (
            <div className="flex w-full max-w-sm">
              <Input 
                placeholder="username"
                className="rounded-r-none border-r-0"
              />
              <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-input bg-muted text-muted-foreground text-sm">
                @company.com
              </span>
            </div>
          ),
          code: `<div className="flex w-full max-w-sm">
  <Input 
    placeholder="username"
    className="rounded-r-none border-r-0"
  />
  <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-input bg-muted text-muted-foreground text-sm">
    @company.com
  </span>
</div>`
        },
        {
          name: 'File Size',
          description: 'Size input with unit suffix',
          component: (
            <div className="flex w-full max-w-sm">
              <Input 
                type="number"
                placeholder="0"
                className="rounded-r-none border-r-0"
              />
              <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-input bg-muted text-muted-foreground text-sm">
                MB
              </span>
            </div>
          ),
          code: `<div className="flex w-full max-w-sm">
  <Input 
    type="number"
    placeholder="0"
    className="rounded-r-none border-r-0"
  />
  <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-input bg-muted text-muted-foreground text-sm">
    MB
  </span>
</div>`
        }
      ]
    },
    {
      category: 'Radio & Checkbox Add-ons',
      description: 'Input groups with radio buttons and checkboxes',
      examples: [
        {
          name: 'Payment Method',
          description: 'Payment selection with radio buttons',
          component: (
            <div className="space-y-4 w-full max-w-md">
              <Label className="text-sm font-medium font-display">Payment Method</Label>
              <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
                <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
                  <RadioGroupItem value="credit" id="credit" />
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="credit" className="flex-1 font-body">Credit Card</Label>
                  <span className="text-sm text-muted-foreground">•••• 4242</span>
                </div>
                <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
                  <RadioGroupItem value="bank" id="bank" />
                  <User className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="bank" className="flex-1 font-body">Bank Transfer</Label>
                  <span className="text-sm text-muted-foreground">•••• 1234</span>
                </div>
                <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
                  <RadioGroupItem value="crypto" id="crypto" />
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="crypto" className="flex-1 font-body">Cryptocurrency</Label>
                  <span className="text-sm text-muted-foreground">Bitcoin</span>
                </div>
              </RadioGroup>
            </div>
          ),
          code: `<div className="space-y-4 w-full max-w-md">
  <Label className="text-sm font-medium">Payment Method</Label>
  <RadioGroup value={selectedPayment} onValueChange={setSelectedPayment}>
    <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
      <RadioGroupItem value="credit" id="credit" />
      <CreditCard className="h-4 w-4 text-muted-foreground" />
      <Label htmlFor="credit" className="flex-1">Credit Card</Label>
      <span className="text-sm text-muted-foreground">•••• 4242</span>
    </div>
    <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
      <RadioGroupItem value="bank" id="bank" />
      <User className="h-4 w-4 text-muted-foreground" />
      <Label htmlFor="bank" className="flex-1">Bank Transfer</Label>
      <span className="text-sm text-muted-foreground">•••• 1234</span>
    </div>
    <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
      <RadioGroupItem value="crypto" id="crypto" />
      <DollarSign className="h-4 w-4 text-muted-foreground" />
      <Label htmlFor="crypto" className="flex-1">Cryptocurrency</Label>
      <span className="text-sm text-muted-foreground">Bitcoin</span>
    </div>
  </RadioGroup>
</div>`
        },
        {
          name: 'Notification Settings',
          description: 'Settings with checkboxes and switches',
          component: (
            <div className="space-y-4 w-full max-w-md">
              <Label className="text-sm font-medium font-display">Notification Preferences</Label>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-input rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Bell className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <Label className="font-body">Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">Receive alerts on your device</p>
                    </div>
                  </div>
                  <Switch checked={notifications} onCheckedChange={setNotifications} />
                </div>
                <div className="flex items-center space-x-3 p-3 border border-input rounded-lg">
                  <Checkbox id="email-alerts" />
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="email-alerts" className="flex-1 font-body">Email Alerts</Label>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-input rounded-lg">
                  <Checkbox id="sms-alerts" />
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="sms-alerts" className="flex-1 font-body">SMS Alerts</Label>
                </div>
                <div className="flex items-center space-x-3 p-3 border border-input rounded-lg">
                  <Checkbox id="price-alerts" defaultChecked />
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                  <Label htmlFor="price-alerts" className="flex-1 font-body">Price Alerts</Label>
                </div>
              </div>
            </div>
          ),
          code: `<div className="space-y-4 w-full max-w-md">
  <Label className="text-sm font-medium">Notification Preferences</Label>
  <div className="space-y-3">
    <div className="flex items-center justify-between p-3 border border-input rounded-lg">
      <div className="flex items-center space-x-3">
        <Bell className="h-4 w-4 text-muted-foreground" />
        <div>
          <Label>Push Notifications</Label>
          <p className="text-sm text-muted-foreground">Receive alerts on your device</p>
        </div>
      </div>
      <Switch checked={notifications} onCheckedChange={setNotifications} />
    </div>
    <div className="flex items-center space-x-3 p-3 border border-input rounded-lg">
      <Checkbox id="email-alerts" />
      <Mail className="h-4 w-4 text-muted-foreground" />
      <Label htmlFor="email-alerts" className="flex-1">Email Alerts</Label>
    </div>
    <div className="flex items-center space-x-3 p-3 border border-input rounded-lg">
      <Checkbox id="sms-alerts" />
      <MessageSquare className="h-4 w-4 text-muted-foreground" />
      <Label htmlFor="sms-alerts" className="flex-1">SMS Alerts</Label>
    </div>
    <div className="flex items-center space-x-3 p-3 border border-input rounded-lg">
      <Checkbox id="price-alerts" defaultChecked />
      <TrendingUp className="h-4 w-4 text-muted-foreground" />
      <Label htmlFor="price-alerts" className="flex-1">Price Alerts</Label>
    </div>
  </div>
</div>`
        }
      ]
    },
    {
      category: 'Complex Add-ons',
      description: 'Advanced input groups with multiple elements',
      examples: [
        {
          name: 'Advanced Search',
          description: 'Multi-field search with filters',
          component: (
            <div className="space-y-4 w-full max-w-lg">
              <div className="flex space-x-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search securities..."
                    className="pl-10"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="stocks">Stocks</SelectItem>
                    <SelectItem value="etfs">ETFs</SelectItem>
                    <SelectItem value="options">Options</SelectItem>
                  </SelectContent>
                </Select>
                <Button>
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex space-x-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="gainers" />
                  <Label htmlFor="gainers" className="text-sm font-body">Top Gainers</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="volume" />
                  <Label htmlFor="volume" className="text-sm font-body">High Volume</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="dividend" />
                  <Label htmlFor="dividend" className="text-sm font-body">Dividend Stocks</Label>
                </div>
              </div>
            </div>
          ),
          code: `<div className="space-y-4 w-full max-w-lg">
  <div className="flex space-x-2">
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input 
        placeholder="Search securities..."
        className="pl-10"
      />
    </div>
    <Select defaultValue="all">
      <SelectTrigger className="w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All Types</SelectItem>
        <SelectItem value="stocks">Stocks</SelectItem>
        <SelectItem value="etfs">ETFs</SelectItem>
        <SelectItem value="options">Options</SelectItem>
      </SelectContent>
    </Select>
    <Button>
      <Filter className="h-4 w-4" />
    </Button>
  </div>
  <div className="flex space-x-2">
    <div className="flex items-center space-x-2">
      <Checkbox id="gainers" />
      <Label htmlFor="gainers" className="text-sm">Top Gainers</Label>
    </div>
    <div className="flex items-center space-x-2">
      <Checkbox id="volume" />
      <Label htmlFor="volume" className="text-sm">High Volume</Label>
    </div>
    <div className="flex items-center space-x-2">
      <Checkbox id="dividend" />
      <Label htmlFor="dividend" className="text-sm">Dividend Stocks</Label>
    </div>
  </div>
</div>`
        },
        {
          name: 'File Upload',
          description: 'File upload with drag & drop and options',
          component: (
            <div className="w-full max-w-md space-y-4">
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm font-medium font-display mb-1">Drop files here or click to upload</p>
                <p className="text-xs text-muted-foreground font-body">PDF, DOC, XLS up to 10MB</p>
                <Input type="file" className="hidden" />
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Checkbox id="encrypt" />
                  <Label htmlFor="encrypt" className="text-sm font-body">Encrypt file</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="notify" />
                  <Label htmlFor="notify" className="text-sm font-body">Notify when processed</Label>
                </div>
              </div>
              <Button className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Upload Documents
              </Button>
            </div>
          ),
          code: `<div className="w-full max-w-md space-y-4">
  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
    <p className="text-sm font-medium mb-1">Drop files here or click to upload</p>
    <p className="text-xs text-muted-foreground">PDF, DOC, XLS up to 10MB</p>
    <Input type="file" className="hidden" />
  </div>
  <div className="flex items-center space-x-4">
    <div className="flex items-center space-x-2">
      <Checkbox id="encrypt" />
      <Label htmlFor="encrypt" className="text-sm">Encrypt file</Label>
    </div>
    <div className="flex items-center space-x-2">
      <Checkbox id="notify" />
      <Label htmlFor="notify" className="text-sm">Notify when processed</Label>
    </div>
  </div>
  <Button className="w-full">
    <Upload className="h-4 w-4 mr-2" />
    Upload Documents
  </Button>
</div>`
        }
      ]
    }
  ];

  const InputGroupExample = ({ example, category }: { example: any, category: string }) => (
    <Card className="group hover:shadow-md transition-all duration-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-semibold font-display">{example.name}</h4>
            <p className="text-sm text-muted-foreground font-body">{example.description}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(example.code, `${category}-${example.name}`)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {copiedCode === `${category}-${example.name}` ? (
              <CheckCircle className="h-4 w-4 text-success" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
        
        <div className="mb-4">
          {example.component}
        </div>
        
        <div className="p-3 bg-muted/30 rounded-lg">
          <code className="text-xs font-mono text-muted-foreground break-all">
            {example.code.split('\n')[0]}...
          </code>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Layers className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Input Groups</h1>
            <p className="text-muted-foreground font-body">Input fields with integrated add-ons, selectors, and interactive elements</p>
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
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Button Add-ons</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Input fields with integrated action buttons
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <ChevronDown className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Select Add-ons</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Dropdown selectors combined with input fields
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <AtSign className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Icon & Text Add-ons</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Visual indicators and text prefixes/suffixes
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Radio & Checkbox</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Selection controls with input combinations
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Input Group Examples by Category */}
      {inputGroupExamples.map((category) => (
        <section key={category.category}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Layers className="h-5 w-5 mr-2 text-primary" />
                {category.category}
              </CardTitle>
              <CardDescription className="font-body">
                {category.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.examples.map((example) => (
                  <InputGroupExample 
                    key={example.name} 
                    example={example} 
                    category={category.category}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      ))}

      {/* Trading-Specific Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <DollarSign className="h-5 w-5 mr-2 text-primary" />
              Trading-Specific Input Groups
            </CardTitle>
            <CardDescription className="font-body">
              Specialized input combinations for financial and trading applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Order Entry Form */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Order Entry Form</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border max-w-md">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium font-display mb-2 block">Symbol</Label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          placeholder="Enter symbol (e.g., AAPL)"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium font-display mb-2 block">Quantity</Label>
                        <Input type="number" placeholder="100" />
                      </div>
                      <div>
                        <Label className="text-sm font-medium font-display mb-2 block">Order Type</Label>
                        <Select defaultValue="market">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="market">Market</SelectItem>
                            <SelectItem value="limit">Limit</SelectItem>
                            <SelectItem value="stop">Stop</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <Label className="text-sm font-medium font-display mb-2 block">Price</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          type="number"
                          placeholder="0.00"
                          className="pl-10"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="all-or-none" />
                        <Label htmlFor="all-or-none" className="text-sm font-body">All or None</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox id="extended-hours" />
                        <Label htmlFor="extended-hours" className="text-sm font-body">Extended Hours</Label>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <Button variant="outline" className="w-full">
                        Preview
                      </Button>
                      <Button className="w-full">
                        Place Order
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Portfolio Filter */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Portfolio Filter</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border max-w-lg">
                  <div className="space-y-4">
                    <div className="flex space-x-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                          placeholder="Filter positions..."
                          className="pl-10"
                        />
                      </div>
                      <Select defaultValue="all">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="stocks">Stocks</SelectItem>
                          <SelectItem value="options">Options</SelectItem>
                          <SelectItem value="etfs">ETFs</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium font-display mb-2 block">Min Value</Label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input 
                            type="number"
                            placeholder="0"
                            className="pl-10"
                          />
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium font-display mb-2 block">Max Value</Label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input 
                            type="number"
                            placeholder="100000"
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-medium font-display">Performance Filter</Label>
                      <div className="flex flex-wrap gap-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox id="gainers" />
                          <Label htmlFor="gainers" className="text-sm font-body">Gainers</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="losers" />
                          <Label htmlFor="losers" className="text-sm font-body">Losers</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox id="dividend" />
                          <Label htmlFor="dividend" className="text-sm font-body">Dividend</Label>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" className="flex-1">
                        Reset
                      </Button>
                      <Button className="flex-1">
                        Apply Filters
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Implementation Guide */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Implementation Guide
            </CardTitle>
            <CardDescription className="font-body">
              Code patterns and best practices for building input groups
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Basic Pattern */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Basic Input Group Pattern</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Button Add-on Pattern
<div className="flex w-full max-w-sm">
  <Input 
    placeholder="Enter value"
    className="rounded-r-none border-r-0"
  />
  <Button className="rounded-l-none border-l-0">
    Action
  </Button>
</div>

// Icon Add-on Pattern
<div className="relative w-full max-w-sm">
  <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
  <Input 
    placeholder="Enter value"
    className="pl-10"
  />
</div>

// Select Add-on Pattern
<div className="flex w-full max-w-sm">
  <Select>
    <SelectTrigger className="w-20 rounded-r-none border-r-0">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="option1">Option 1</SelectItem>
    </SelectContent>
  </Select>
  <Input className="rounded-l-none border-l-0" />
</div>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Core patterns for building input groups</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Button Add-on Pattern
<div className="flex w-full max-w-sm">
  <Input 
    placeholder="Enter value"
    className="rounded-r-none border-r-0"
  />
  <Button className="rounded-l-none border-l-0">
    Action
  </Button>
</div>

// Icon Add-on Pattern
<div className="relative w-full max-w-sm">
  <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
  <Input 
    placeholder="Enter value"
    className="pl-10"
  />
</div>

// Select Add-on Pattern
<div className="flex w-full max-w-sm">
  <Select>
    <SelectTrigger className="w-20 rounded-r-none border-r-0">
      <SelectValue />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="option1">Option 1</SelectItem>
    </SelectContent>
  </Select>
  <Input className="rounded-l-none border-l-0" />
</div>`, 'basic-patterns')}
                    >
                      {copiedCode === 'basic-patterns' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Styling Guidelines */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Styling Guidelines</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Border Radius Management</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`// Left element
className="rounded-r-none border-r-0"

// Middle element  
className="rounded-none border-r-0 border-l-0"

// Right element
className="rounded-l-none border-l-0"`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Remove borders and radius between connected elements</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Icon Positioning</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`// Left icon
className="absolute left-3 top-1/2 transform -translate-y-1/2"
inputClassName="pl-10"

// Right icon
className="absolute right-3 top-1/2 transform -translate-y-1/2"
inputClassName="pr-10"`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Position icons with proper padding adjustments</p>
                  </div>
                </div>
              </div>

              {/* Accessibility */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Accessibility Considerations</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Proper labeling for input groups
<div className="space-y-2">
  <Label htmlFor="search-input">Search</Label>
  <div className="flex">
    <Input 
      id="search-input"
      placeholder="Enter search term"
      aria-describedby="search-help"
    />
    <Button type="submit" aria-label="Search">
      <Search className="h-4 w-4" />
    </Button>
  </div>
  <p id="search-help" className="text-sm text-muted-foreground">
    Search across all securities and portfolios
  </p>
</div>

// Radio group with proper structure
<RadioGroup value={value} onValueChange={setValue}>
  <div className="space-y-2">
    <Label>Payment Method</Label>
    <div className="space-y-2">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="credit" id="credit" />
        <Label htmlFor="credit">Credit Card</Label>
      </div>
    </div>
  </div>
</RadioGroup>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Ensure proper labeling and ARIA attributes for screen readers</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Proper labeling for input groups
<div className="space-y-2">
  <Label htmlFor="search-input">Search</Label>
  <div className="flex">
    <Input 
      id="search-input"
      placeholder="Enter search term"
      aria-describedby="search-help"
    />
    <Button type="submit" aria-label="Search">
      <Search className="h-4 w-4" />
    </Button>
  </div>
  <p id="search-help" className="text-sm text-muted-foreground">
    Search across all securities and portfolios
  </p>
</div>`, 'accessibility')}
                    >
                      {copiedCode === 'accessibility' ? (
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
              Guidelines for effective input group design and implementation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Keep related elements visually connected with seamless borders</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent sizing across all elements in a group</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear visual hierarchy with proper contrast</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use icons and text add-ons to provide context</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Ensure responsive behavior on all screen sizes</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Interaction Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Make button actions clear and predictable</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide immediate feedback for user actions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use proper focus management for keyboard navigation</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Group related controls logically</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Validate input in real-time when appropriate</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading-Specific Guidelines</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Financial Inputs</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use currency symbols and formatting</li>
                    <li>• Validate numerical ranges</li>
                    <li>• Show calculation results in real-time</li>
                    <li>• Include precision controls for decimals</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Search className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Security Search</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Provide autocomplete suggestions</li>
                    <li>• Include security type filters</li>
                    <li>• Show real-time search results</li>
                    <li>• Support symbol and company name search</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Settings className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Order Controls</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Group related order parameters</li>
                    <li>• Provide order type explanations</li>
                    <li>• Include risk warnings when needed</li>
                    <li>• Show order preview before submission</li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold font-display text-blue-900">Accessibility & Usability</h4>
              </div>
              <ul className="text-sm text-blue-800 font-body space-y-2">
                <li>• Ensure all interactive elements are keyboard accessible</li>
                <li>• Provide clear labels and descriptions for screen readers</li>
                <li>• Use appropriate ARIA attributes for complex controls</li>
                <li>• Test with various input methods (mouse, keyboard, touch)</li>
                <li>• Maintain consistent tab order throughout the form</li>
                <li>• Provide error messages and validation feedback</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}