import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Shapes, Search, Copy, CheckCircle, Download, Eye, Filter, Grid3X3, List, Home, Menu, X, ChevronLeft, ChevronRight, ChevronUp, ChevronDown, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Plus, Minus, Settings, MoreHorizontal, MoreVertical, TrendingUp, TrendingDown, BarChart3, LineChart, PieChart, DollarSign, CreditCard, Wallet, Coins, Calculator, Target, Activity, FileText, File, Folder, Image, Video, Music, Download as DownloadIcon, Upload, Share, Link, Mail, MessageSquare, Phone, Bell, BellOff, User, Users, UserPlus, UserMinus, Crown, Shield, Lock, Unlock, Key, Palette, Type, Layout, Layers3, Brush, Pen, Edit, Trash2, Check, CheckCircle2, AlertCircle, AlertTriangle, Info, HelpCircle, XCircle, Clock, Calendar, CalendarDays, Timer, Sun, Moon, Cloud, MapPin, Globe, Smartphone, Monitor, Laptop, Tablet, Wifi, WifiOff, Bluetooth, Battery, Zap, ShoppingCart, ShoppingBag, Package, Truck, Store, Tag, Heart, Star, Bookmark, ThumbsUp, ThumbsDown, Flag, Search as SearchIcon, Filter as FilterIcon, RefreshCw as Refresh, RotateCcw, Maximize, Minimize, Volume2, VolumeX, Play, Pause, Square, SkipBack, SkipForward, ExternalLink } from 'lucide-react';
import { useState, useMemo } from 'react';

export function IconsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);

  const copyToClipboard = (iconName: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedIcon(iconName);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  // Comprehensive icon library organized by categories
  const iconLibrary = {
    'navigation': {
      name: 'Navigation & Interface',
      description: 'Icons for navigation, menus, and basic interface elements',
      icons: [
        { name: 'Home', component: Home, usage: 'Homepage, dashboard navigation' },
        { name: 'Menu', component: Menu, usage: 'Mobile menu toggle, hamburger menu' },
        { name: 'X', component: X, usage: 'Close buttons, dismiss actions' },
        { name: 'ChevronLeft', component: ChevronLeft, usage: 'Previous, back navigation' },
        { name: 'ChevronRight', component: ChevronRight, usage: 'Next, forward navigation' },
        { name: 'ChevronUp', component: ChevronUp, usage: 'Collapse, scroll up' },
        { name: 'ChevronDown', component: ChevronDown, usage: 'Expand, dropdown, scroll down' },
        { name: 'ArrowLeft', component: ArrowLeft, usage: 'Back navigation, previous page' },
        { name: 'ArrowRight', component: ArrowRight, usage: 'Forward navigation, next page' },
        { name: 'ArrowUp', component: ArrowUp, usage: 'Scroll to top, increase value' },
        { name: 'ArrowDown', component: ArrowDown, usage: 'Scroll down, decrease value' },
        { name: 'Plus', component: Plus, usage: 'Add new, create, expand' },
        { name: 'Minus', component: Minus, usage: 'Remove, delete, collapse' },
        { name: 'Settings', component: Settings, usage: 'Configuration, preferences' },
        { name: 'MoreHorizontal', component: MoreHorizontal, usage: 'More options menu' },
        { name: 'MoreVertical', component: MoreVertical, usage: 'Vertical options menu' },
      ]
    },
    'trading': {
      name: 'Trading & Finance',
      description: 'Icons specifically for trading platforms and financial applications',
      icons: [
        { name: 'TrendingUp', component: TrendingUp, usage: 'Positive trends, profit, growth' },
        { name: 'TrendingDown', component: TrendingDown, usage: 'Negative trends, loss, decline' },
        { name: 'BarChart3', component: BarChart3, usage: 'Trading charts, analytics' },
        { name: 'LineChart', component: LineChart, usage: 'Price charts, performance graphs' },
        { name: 'PieChart', component: PieChart, usage: 'Portfolio allocation, distribution' },
        { name: 'DollarSign', component: DollarSign, usage: 'Currency, price, financial values' },
        { name: 'CreditCard', component: CreditCard, usage: 'Payment methods, billing' },
        { name: 'Wallet', component: Wallet, usage: 'Account balance, digital wallet' },
        { name: 'Coins', component: Coins, usage: 'Cryptocurrency, tokens, coins' },
        { name: 'Calculator', component: Calculator, usage: 'Calculations, profit/loss calculator' },
        { name: 'Target', component: Target, usage: 'Goals, targets, objectives' },
        { name: 'Activity', component: Activity, usage: 'Market activity, live data' },
      ]
    },
    'content': {
      name: 'Content & Media',
      description: 'Icons for files, documents, and media content',
      icons: [
        { name: 'FileText', component: FileText, usage: 'Documents, reports, text files' },
        { name: 'File', component: File, usage: 'Generic files, attachments' },
        { name: 'Folder', component: Folder, usage: 'Directories, organization' },
        { name: 'Image', component: Image, usage: 'Photos, graphics, visual content' },
        { name: 'Video', component: Video, usage: 'Video content, media files' },
        { name: 'Music', component: Music, usage: 'Audio files, sound' },
        { name: 'Download', component: DownloadIcon, usage: 'Download files, export data' },
        { name: 'Upload', component: Upload, usage: 'Upload files, import data' },
        { name: 'Share', component: Share, usage: 'Share content, social sharing' },
        { name: 'Link', component: Link, usage: 'External links, URLs' },
      ]
    },
    'communication': {
      name: 'Communication',
      description: 'Icons for messaging, notifications, and communication features',
      icons: [
        { name: 'Mail', component: Mail, usage: 'Email, messages, contact' },
        { name: 'MessageSquare', component: MessageSquare, usage: 'Chat, comments, discussions' },
        { name: 'Phone', component: Phone, usage: 'Phone calls, contact information' },
        { name: 'Bell', component: Bell, usage: 'Notifications, alerts, reminders' },
        { name: 'BellOff', component: BellOff, usage: 'Muted notifications, disabled alerts' },
      ]
    },
    'user': {
      name: 'User & Account',
      description: 'Icons for user profiles, accounts, and authentication',
      icons: [
        { name: 'User', component: User, usage: 'User profile, account, person' },
        { name: 'Users', component: Users, usage: 'Multiple users, team, community' },
        { name: 'UserPlus', component: UserPlus, usage: 'Add user, invite, register' },
        { name: 'UserMinus', component: UserMinus, usage: 'Remove user, delete account' },
        { name: 'Crown', component: Crown, usage: 'Premium features, VIP status' },
        { name: 'Shield', component: Shield, usage: 'Security, protection, safety' },
        { name: 'Lock', component: Lock, usage: 'Locked content, private, secure' },
        { name: 'Unlock', component: Unlock, usage: 'Unlocked content, accessible' },
        { name: 'Key', component: Key, usage: 'Authentication, access keys' },
      ]
    },
    'design': {
      name: 'Design & Tools',
      description: 'Icons for design tools, editing, and creative functions',
      icons: [
        { name: 'Palette', component: Palette, usage: 'Colors, themes, design' },
        { name: 'Type', component: Type, usage: 'Typography, text formatting' },
        { name: 'Layout', component: Layout, usage: 'Page layout, structure' },
        { name: 'Layers3', component: Layers3, usage: 'Layers, components, organization' },
        { name: 'Brush', component: Brush, usage: 'Painting, creative tools' },
        { name: 'Pen', component: Pen, usage: 'Writing, editing, annotation' },
        { name: 'Edit', component: Edit, usage: 'Edit content, modify' },
        { name: 'Trash2', component: Trash2, usage: 'Delete, remove, trash' },
      ]
    },
    'status': {
      name: 'Status & Feedback',
      description: 'Icons for status indicators, feedback, and system states',
      icons: [
        { name: 'Check', component: Check, usage: 'Success, completed, confirmed' },
        { name: 'CheckCircle2', component: CheckCircle2, usage: 'Success state, validation' },
        { name: 'AlertCircle', component: AlertCircle, usage: 'Information, neutral alerts' },
        { name: 'AlertTriangle', component: AlertTriangle, usage: 'Warning, caution, attention' },
        { name: 'Info', component: Info, usage: 'Information, help, details' },
        { name: 'HelpCircle', component: HelpCircle, usage: 'Help, support, questions' },
        { name: 'XCircle', component: XCircle, usage: 'Error, failure, cancel' },
      ]
    },
    'time': {
      name: 'Time & Calendar',
      description: 'Icons for time-related functions and calendar features',
      icons: [
        { name: 'Clock', component: Clock, usage: 'Time, schedule, duration' },
        { name: 'Calendar', component: Calendar, usage: 'Dates, events, scheduling' },
        { name: 'CalendarDays', component: CalendarDays, usage: 'Multiple dates, date range' },
        { name: 'Timer', component: Timer, usage: 'Countdown, stopwatch, timing' },
      ]
    },
    'system': {
      name: 'System & Technology',
      description: 'Icons for devices, connectivity, and system functions',
      icons: [
        { name: 'Sun', component: Sun, usage: 'Light mode, day theme' },
        { name: 'Moon', component: Moon, usage: 'Dark mode, night theme' },
        { name: 'Smartphone', component: Smartphone, usage: 'Mobile devices, phone' },
        { name: 'Monitor', component: Monitor, usage: 'Desktop, computer screen' },
        { name: 'Laptop', component: Laptop, usage: 'Laptop computer, portable device' },
        { name: 'Tablet', component: Tablet, usage: 'Tablet device, touch screen' },
        { name: 'Wifi', component: Wifi, usage: 'Internet connection, wireless' },
        { name: 'WifiOff', component: WifiOff, usage: 'No internet, offline' },
        { name: 'Battery', component: Battery, usage: 'Power level, battery status' },
        { name: 'Zap', component: Zap, usage: 'Energy, power, electricity' },
      ]
    },
    'actions': {
      name: 'Actions & Controls',
      description: 'Icons for interactive elements and control functions',
      icons: [
        { name: 'Search', component: SearchIcon, usage: 'Search functionality, find' },
        { name: 'Filter', component: FilterIcon, usage: 'Filter content, sort options' },
        { name: 'Refresh', component: Refresh, usage: 'Reload, update, sync' },
        { name: 'RotateCcw', component: RotateCcw, usage: 'Undo, reset, reverse' },
        { name: 'Maximize', component: Maximize, usage: 'Expand, fullscreen, enlarge' },
        { name: 'Minimize', component: Minimize, usage: 'Collapse, reduce, shrink' },
        { name: 'Play', component: Play, usage: 'Start, play media, begin' },
        { name: 'Pause', component: Pause, usage: 'Pause media, stop temporarily' },
        { name: 'Square', component: Square, usage: 'Stop, end, terminate' },
        { name: 'Volume2', component: Volume2, usage: 'Audio on, sound enabled' },
        { name: 'VolumeX', component: VolumeX, usage: 'Audio off, muted sound' },
      ]
    }
  };

  const categories = [
    { id: 'all', name: 'All Icons', count: Object.values(iconLibrary).reduce((acc, cat) => acc + cat.icons.length, 0) },
    ...Object.entries(iconLibrary).map(([key, category]) => ({
      id: key,
      name: category.name,
      count: category.icons.length
    }))
  ];

  const filteredIcons = useMemo(() => {
    let allIcons: any[] = [];
    
    if (selectedCategory === 'all') {
      allIcons = Object.entries(iconLibrary).flatMap(([categoryKey, category]) =>
        category.icons.map(icon => ({ ...icon, category: categoryKey, categoryName: category.name }))
      );
    } else {
      const category = iconLibrary[selectedCategory as keyof typeof iconLibrary];
      if (category) {
        allIcons = category.icons.map(icon => ({ ...icon, category: selectedCategory, categoryName: category.name }));
      }
    }

    if (searchTerm) {
      allIcons = allIcons.filter(icon =>
        icon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        icon.usage.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return allIcons;
  }, [searchTerm, selectedCategory]);

  const IconCard = ({ icon, category }: { icon: any, category: string }) => {
    const IconComponent = icon.component;
    const importCode = `import { ${icon.name} } from 'lucide-react';`;
    const usageCode = `<${icon.name} className="h-5 w-5" />`;

    return (
      <Card className="group hover:shadow-md transition-all duration-200 hover:border-primary/30">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center justify-center w-12 h-12 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
              <IconComponent className="h-6 w-6 text-foreground group-hover:text-primary transition-colors" />
            </div>
            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(`${icon.name}-import`, importCode)}
                className="h-8 w-8 p-0"
              >
                {copiedIcon === `${icon.name}-import` ? (
                  <CheckCircle className="h-4 w-4 text-success" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-semibold text-sm font-display">{icon.name}</h4>
            <p className="text-xs text-muted-foreground font-body line-clamp-2">{icon.usage}</p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <code className="text-xs bg-muted px-2 py-1 rounded font-mono">Import</code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(`${icon.name}-import`, importCode)}
                  className="h-6 w-6 p-0"
                >
                  {copiedIcon === `${icon.name}-import` ? (
                    <CheckCircle className="h-3 w-3 text-success" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </Button>
              </div>
              <code className="text-xs text-muted-foreground font-mono block truncate">
                {importCode}
              </code>
              
              <div className="flex items-center justify-between">
                <code className="text-xs bg-muted px-2 py-1 rounded font-mono">Usage</code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(`${icon.name}-usage`, usageCode)}
                  className="h-6 w-6 p-0"
                >
                  {copiedIcon === `${icon.name}-usage` ? (
                    <CheckCircle className="h-3 w-3 text-success" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </Button>
              </div>
              <code className="text-xs text-muted-foreground font-mono block truncate">
                {usageCode}
              </code>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const IconListItem = ({ icon, category }: { icon: any, category: string }) => {
    const IconComponent = icon.component;
    const importCode = `import { ${icon.name} } from 'lucide-react';`;

    return (
      <div className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/30 transition-colors group">
        <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg group-hover:bg-primary/10 transition-colors">
            <IconComponent className="h-5 w-5 text-foreground group-hover:text-primary transition-colors" />
          </div>
          <div>
            <h4 className="font-semibold font-display">{icon.name}</h4>
            <p className="text-sm text-muted-foreground font-body">{icon.usage}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <code className="text-xs bg-muted px-2 py-1 rounded font-mono hidden md:block">
            {importCode}
          </code>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyToClipboard(`${icon.name}-import`, importCode)}
          >
            {copiedIcon === `${icon.name}-import` ? (
              <CheckCircle className="h-4 w-4 text-success" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shapes className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Icons</h1>
            <p className="text-muted-foreground font-body">Complete Lucide React icon library with usage examples</p>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20">
          {filteredIcons.length} Icons
        </Badge>
      </div>

      {/* Lucide React Link */}
      <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Shapes className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold font-display">Need More Icons?</h3>
                <p className="text-muted-foreground font-body">
                  Access the complete Lucide React library with 1000+ icons for your projects
                </p>
              </div>
            </div>
            <Button asChild className="btn-primary">
              <a 
                href="https://lucide.dev/icons/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <span>Browse Full Library</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search icons by name or usage..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 font-body"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
            className="font-body"
          >
            {category.name}
            <Badge variant="secondary" className="ml-2 text-xs">
              {category.count}
            </Badge>
          </Button>
        ))}
      </div>

      {/* Icon Library */}
      <section>
        {filteredIcons.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 font-display">No icons found</h3>
              <p className="text-muted-foreground font-body">
                Try adjusting your search terms or selecting a different category.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredIcons.map((icon) => (
                  <IconCard key={`${icon.category}-${icon.name}`} icon={icon} category={icon.category} />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredIcons.map((icon) => (
                  <IconListItem key={`${icon.category}-${icon.name}`} icon={icon} category={icon.category} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Usage Guidelines */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Icon Usage Guidelines
            </CardTitle>
            <CardDescription className="font-body">
              Best practices for using icons in your mTrade applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Sizing Standards</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-4 w-4 text-primary" />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">h-4 w-4</code>
                    <span className="text-sm text-muted-foreground font-body">Small icons (16px)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">h-5 w-5</code>
                    <span className="text-sm text-muted-foreground font-body">Default icons (20px)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <DollarSign className="h-6 w-6 text-primary" />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">h-6 w-6</code>
                    <span className="text-sm text-muted-foreground font-body">Large icons (24px)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Wallet className="h-8 w-8 text-primary" />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">h-8 w-8</code>
                    <span className="text-sm text-muted-foreground font-body">Extra large icons (32px)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Color Usage</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">text-primary</code>
                    <span className="text-sm text-muted-foreground font-body">Brand actions</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5" style={{ color: '#00A82D' }} />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">text-success</code>
                    <span className="text-sm text-muted-foreground font-body">Success states</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">text-warning</code>
                    <span className="text-sm text-muted-foreground font-body">Warning states</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <XCircle className="h-5 w-5 text-destructive" />
                    <code className="text-sm bg-muted px-2 py-1 rounded font-mono">text-destructive</code>
                    <span className="text-sm text-muted-foreground font-body">Error states</span>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading Context Examples</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="h-5 w-5" style={{ color: '#00A82D' }} />
                    <span className="font-medium font-display">Profit Indicator</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-body">
                    Use TrendingUp with mT-Green for positive performance
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <span className="font-medium font-display">Analytics</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-body">
                    Use BarChart3 for trading analytics and data visualization
                  </p>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Bell className="h-5 w-5 text-warning" />
                    <span className="font-medium font-display">Alerts</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-body">
                    Use Bell for price alerts and notifications
                  </p>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <ExternalLink className="h-5 w-5 text-primary" />
                <h4 className="font-semibold font-display">External Resources</h4>
              </div>
              <p className="text-sm text-muted-foreground font-body mb-3">
                For additional icons beyond our curated selection, visit the official Lucide React documentation:
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" size="sm" asChild>
                  <a href="https://lucide.dev/icons/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
                    <span>Browse All Icons</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://lucide.dev/guide/installation" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
                    <span>Installation Guide</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href="https://github.com/lucide-icons/lucide" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
                    <span>GitHub Repository</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}