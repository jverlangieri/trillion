import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Navigation,
  Home,
  ChevronRight,
  ArrowRight,
  Check,
  Circle,
  Dot,
  Copy,
  CheckCircle,
  Eye,
  BarChart3,
  DollarSign,
  TrendingUp,
  User,
  Settings,
  FileText,
  Calendar,
  Mail,
  Bell,
  Search,
  Filter,
  Download,
  Upload,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  MoreHorizontal,
  Star,
  Heart,
  Bookmark,
  Target,
  Activity,
  Zap,
  Shield,
  Lock,
  Key,
  Globe,
  Smartphone,
  Monitor,
  Wifi,
  Battery,
  Volume2,
  Camera,
  Mic,
  MessageSquare,
  Phone,
  MapPin,
  ExternalLink,
  RefreshCw,
  RotateCcw,
  Maximize,
  Minimize,
  VolumeX,
  Sun,
  Moon,
  Cloud,
  Tablet,
  Laptop,
  Layers,
  Grid3X3,
  List,
  Archive,
  Package,
  Truck,
  Store,
  CreditCard,
  Wallet,
  PieChart,
  LineChart,
  Crown,
  Award,
  Flag,
  AlertCircle,
  AlertTriangle,
  Info,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import { useState } from 'react';

export function NavigationPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [currentStep, setCurrentStep] = useState(2);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Breadcrumb examples
  const breadcrumbExamples = [
    {
      name: 'Simple Breadcrumb',
      items: [
        { label: 'Home', href: '/', icon: Home },
        { label: 'Portfolio', href: '/portfolio' },
        { label: 'Holdings', href: '/portfolio/holdings' }
      ]
    },
    {
      name: 'Trading Breadcrumb',
      items: [
        { label: 'Dashboard', href: '/', icon: BarChart3 },
        { label: 'Trading', href: '/trading' },
        { label: 'Orders', href: '/trading/orders' },
        { label: 'Order Details', href: '/trading/orders/123' }
      ]
    },
    {
      name: 'Account Breadcrumb',
      items: [
        { label: 'Home', href: '/', icon: Home },
        { label: 'Account', href: '/account', icon: User },
        { label: 'Settings', href: '/account/settings', icon: Settings },
        { label: 'Security', href: '/account/settings/security' }
      ]
    }
  ];

  // Tab navigation examples
  const tabExamples = [
    {
      name: 'Portfolio Tabs',
      tabs: [
        { id: 'overview', label: 'Overview', icon: BarChart3, count: null },
        { id: 'positions', label: 'Positions', icon: TrendingUp, count: 12 },
        { id: 'orders', label: 'Orders', icon: FileText, count: 3 },
        { id: 'history', label: 'History', icon: Calendar, count: null }
      ]
    },
    {
      name: 'Account Tabs',
      tabs: [
        { id: 'profile', label: 'Profile', icon: User, count: null },
        { id: 'security', label: 'Security', icon: Shield, count: 2 },
        { id: 'notifications', label: 'Notifications', icon: Bell, count: 5 },
        { id: 'preferences', label: 'Preferences', icon: Settings, count: null }
      ]
    }
  ];

  // Step indicator examples
  const stepExamples = [
    {
      name: 'Order Process',
      steps: [
        { id: 1, label: 'Select Stock', description: 'Choose the stock to trade', status: 'completed' },
        { id: 2, label: 'Order Details', description: 'Set quantity and price', status: 'current' },
        { id: 3, label: 'Review', description: 'Confirm order details', status: 'pending' },
        { id: 4, label: 'Execute', description: 'Place the order', status: 'pending' }
      ]
    },
    {
      name: 'Account Setup',
      steps: [
        { id: 1, label: 'Personal Info', description: 'Basic information', status: 'completed' },
        { id: 2, label: 'Verification', description: 'Identity verification', status: 'completed' },
        { id: 3, label: 'Funding', description: 'Add funds to account', status: 'current' },
        { id: 4, label: 'Trading', description: 'Start trading', status: 'pending' }
      ]
    }
  ];

  // Navigation bar variants with gradients and backgrounds
  const navBarVariants = [
    {
      name: 'Gradient Primary',
      className: 'bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800',
      textColor: 'text-primary-foreground',
      description: 'Primary gradient using mT-Blue color ramp'
    },
    {
      name: 'Primary Light',
      className: 'bg-primary-50',
      textColor: 'text-primary-700',
      description: 'Light background using primary-50'
    },
    {
      name: 'Primary Standard',
      className: 'bg-primary',
      textColor: 'text-primary-foreground',
      description: 'Standard primary background'
    },
    {
      name: 'Primary Dark',
      className: 'bg-primary-900',
      textColor: 'text-primary-foreground',
      description: 'Dark background using primary-900'
    }
  ];

  const Breadcrumb = ({ items }: { items: any[] }) => (
    <nav className="flex items-center space-x-2 text-sm font-body">
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
          <div className="flex items-center space-x-1">
            {item.icon && <item.icon className="h-4 w-4" />}
            <a 
              href={item.href}
              className={`hover:text-primary transition-colors ${
                index === items.length - 1 
                  ? 'text-foreground font-medium' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </a>
          </div>
        </div>
      ))}
    </nav>
  );

  const TabNavigation = ({ tabs, activeTab, onTabChange }: { tabs: any[], activeTab: string, onTabChange: (tab: string) => void }) => (
    <div className="border-b border-border">
      <nav className="flex space-x-8">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors font-body ${
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
              {tab.count && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {tab.count}
                </Badge>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );

  const StepIndicator = ({ steps, currentStep }: { steps: any[], currentStep: number }) => (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => {
        const isCompleted = step.status === 'completed';
        const isCurrent = step.status === 'current';
        const isLast = index === steps.length - 1;

        return (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                isCompleted 
                  ? 'bg-success border-success text-success-foreground' 
                  : isCurrent 
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-background border-muted-foreground text-muted-foreground'
              }`}>
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span className="text-sm font-semibold font-display">{step.id}</span>
                )}
              </div>
              <div className="mt-2 text-center">
                <p className={`text-sm font-medium font-display ${
                  isCurrent ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'
                }`}>
                  {step.label}
                </p>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  {step.description}
                </p>
              </div>
            </div>
            {!isLast && (
              <div className={`flex-1 h-0.5 mx-4 ${
                isCompleted ? 'bg-success' : 'bg-muted'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );

  const NavBarExample = ({ variant }: { variant: any }) => (
    <div className={`${variant.className} p-4 rounded-lg`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8">
              <BarChart3 className={`h-5 w-5 ${variant.textColor}`} />
            </div>
            <span className={`text-xl font-semibold font-display ${variant.textColor}`}>
              mTrade
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            {['Dashboard', 'Portfolio', 'Trading', 'Research'].map((item) => (
              <a
                key={item}
                href="#"
                className={`text-sm font-medium font-body ${variant.textColor} hover:opacity-80 transition-opacity`}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {}}
            className={`${variant.textColor} hover:bg-primary-foreground/10`}
          >
            <Bell className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {}}
            className={`${variant.textColor} hover:bg-primary-foreground/10`}
          >
            <User className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Navigation className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Navigation Components</h1>
            <p className="text-muted-foreground font-body">Breadcrumbs, tab navigation, and step indicators for user guidance</p>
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
                  <ChevronRight className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Breadcrumbs</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Show users their current location in the site hierarchy
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Layers className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Tab Navigation</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Organize content into logical sections with tab interfaces
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Step Indicators</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Guide users through multi-step processes and workflows
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Navigation Bar Variants */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Navigation className="h-5 w-5 mr-2 text-primary" />
              Navigation Bar Variants
            </CardTitle>
            <CardDescription className="font-body">
              Different background styles including gradients and solid colors from the Figma design
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {navBarVariants.map((variant) => (
                <div key={variant.name} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold font-display">{variant.name}</h4>
                      <p className="text-sm text-muted-foreground font-body">{variant.description}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(variant.className, variant.name)}
                    >
                      {copiedCode === variant.name ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <NavBarExample variant={variant} />
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <code className="text-xs font-mono text-muted-foreground">
                      className="{variant.className}"
                    </code>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Breadcrumbs */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ChevronRight className="h-5 w-5 mr-2 text-primary" />
              Breadcrumb Navigation
            </CardTitle>
            <CardDescription className="font-body">
              Hierarchical navigation showing the user's current location
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {breadcrumbExamples.map((example) => (
                <div key={example.name} className="space-y-4">
                  <h4 className="font-semibold font-display">{example.name}</h4>
                  <div className="p-4 border border-border rounded-lg bg-muted/30">
                    <Breadcrumb items={example.items} />
                  </div>
                </div>
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Breadcrumb Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const Breadcrumb = ({ items }) => (
  <nav className="flex items-center space-x-2 text-sm">
    {items.map((item, index) => (
      <div key={index} className="flex items-center space-x-2">
        {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        <div className="flex items-center space-x-1">
          {item.icon && <item.icon className="h-4 w-4" />}
          <a 
            href={item.href}
            className={\`hover:text-primary transition-colors \${
              index === items.length - 1 
                ? 'text-foreground font-medium' 
                : 'text-muted-foreground hover:text-foreground'
            }\`}
          >
            {item.label}
          </a>
        </div>
      </div>
    ))}
  </nav>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Breadcrumb component with icon support</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const Breadcrumb = ({ items }) => (
  <nav className="flex items-center space-x-2 text-sm">
    {items.map((item, index) => (
      <div key={index} className="flex items-center space-x-2">
        {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
        <div className="flex items-center space-x-1">
          {item.icon && <item.icon className="h-4 w-4" />}
          <a 
            href={item.href}
            className={\`hover:text-primary transition-colors \${
              index === items.length - 1 
                ? 'text-foreground font-medium' 
                : 'text-muted-foreground hover:text-foreground'
            }\`}
          >
            {item.label}
          </a>
        </div>
      </div>
    ))}
  </nav>
);`, 'breadcrumb-code')}
                    >
                      {copiedCode === 'breadcrumb-code' ? (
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

      {/* Tab Navigation */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Layers className="h-5 w-5 mr-2 text-primary" />
              Tab Navigation
            </CardTitle>
            <CardDescription className="font-body">
              Organize content into sections with tab-based navigation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {tabExamples.map((example) => (
                <div key={example.name} className="space-y-4">
                  <h4 className="font-semibold font-display">{example.name}</h4>
                  <div className="border border-border rounded-lg overflow-hidden">
                    <TabNavigation 
                      tabs={example.tabs} 
                      activeTab={activeTab} 
                      onTabChange={setActiveTab} 
                    />
                    <div className="p-6 bg-muted/30">
                      <div className="text-center py-8">
                        <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-lg mx-auto mb-4">
                          {(() => {
                            const activeTabData = example.tabs.find(tab => tab.id === activeTab);
                            if (activeTabData?.icon) {
                              const IconComponent = activeTabData.icon;
                              return <IconComponent className="h-8 w-8 text-primary" />;
                            }
                            return null;
                          })()}
                        </div>
                        <h3 className="text-lg font-semibold font-display mb-2">
                          {example.tabs.find(tab => tab.id === activeTab)?.label} Content
                        </h3>
                        <p className="text-muted-foreground font-body">
                          This is the content area for the {example.tabs.find(tab => tab.id === activeTab)?.label.toLowerCase()} tab.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Tab Navigation Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const TabNavigation = ({ tabs, activeTab, onTabChange }) => (
  <div className="border-b border-border">
    <nav className="flex space-x-8">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={\`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors \${
              isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
            }\`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
            {tab.count && (
              <Badge variant="secondary" className="ml-1 text-xs">
                {tab.count}
              </Badge>
            )}
          </button>
        );
      })}
    </nav>
  </div>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Tab navigation with icons and count badges</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const TabNavigation = ({ tabs, activeTab, onTabChange }) => (
  <div className="border-b border-border">
    <nav className="flex space-x-8">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={\`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors \${
              isActive
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
            }\`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
            {tab.count && (
              <Badge variant="secondary" className="ml-1 text-xs">
                {tab.count}
              </Badge>
            )}
          </button>
        );
      })}
    </nav>
  </div>
);`, 'tab-navigation-code')}
                    >
                      {copiedCode === 'tab-navigation-code' ? (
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

      {/* Step Indicators */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Target className="h-5 w-5 mr-2 text-primary" />
              Step Indicators
            </CardTitle>
            <CardDescription className="font-body">
              Guide users through multi-step processes with clear progress indication
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {stepExamples.map((example) => (
                <div key={example.name} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold font-display">{example.name}</h4>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                        disabled={currentStep === 1}
                      >
                        Previous
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
                        disabled={currentStep === 4}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                  <div className="p-6 border border-border rounded-lg bg-muted/30">
                    <StepIndicator steps={example.steps} currentStep={currentStep} />
                  </div>
                </div>
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Step Indicator Variants</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Horizontal Compact */}
                  <div className="space-y-3">
                    <h5 className="font-medium font-display">Horizontal Compact</h5>
                    <div className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between">
                        {[1, 2, 3, 4].map((step, index) => (
                          <div key={step} className="flex items-center">
                            <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${
                              step <= currentStep 
                                ? step === currentStep 
                                  ? 'bg-primary text-primary-foreground' 
                                  : 'bg-success text-success-foreground'
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {step < currentStep ? <Check className="h-4 w-4" /> : step}
                            </div>
                            {index < 3 && (
                              <div className={`w-12 h-0.5 mx-2 ${
                                step < currentStep ? 'bg-success' : 'bg-muted'
                              }`} />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Vertical Steps */}
                  <div className="space-y-3">
                    <h5 className="font-medium font-display">Vertical Steps</h5>
                    <div className="p-4 border border-border rounded-lg">
                      <div className="space-y-4">
                        {['Account Info', 'Verification', 'Funding', 'Complete'].map((label, index) => {
                          const stepNum = index + 1;
                          const isCompleted = stepNum < currentStep;
                          const isCurrent = stepNum === currentStep;
                          
                          return (
                            <div key={stepNum} className="flex items-center space-x-3">
                              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${
                                isCompleted 
                                  ? 'bg-success text-success-foreground' 
                                  : isCurrent 
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-muted text-muted-foreground'
                              }`}>
                                {isCompleted ? <Check className="h-4 w-4" /> : stepNum}
                              </div>
                              <span className={`text-sm font-medium font-body ${
                                isCurrent ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'
                              }`}>
                                {label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Step Indicator Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const StepIndicator = ({ steps, currentStep }) => (
  <div className="flex items-center justify-between">
    {steps.map((step, index) => {
      const isCompleted = step.status === 'completed';
      const isCurrent = step.status === 'current';
      const isLast = index === steps.length - 1;

      return (
        <div key={step.id} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div className={\`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors \${
              isCompleted 
                ? 'bg-success border-success text-success-foreground' 
                : isCurrent 
                  ? 'bg-primary border-primary text-primary-foreground'
                  : 'bg-background border-muted-foreground text-muted-foreground'
            }\`}>
              {isCompleted ? (
                <Check className="h-5 w-5" />
              ) : (
                <span className="text-sm font-semibold">{step.id}</span>
              )}
            </div>
            <div className="mt-2 text-center">
              <p className={\`text-sm font-medium \${
                isCurrent ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'
              }\`}>
                {step.label}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {step.description}
              </p>
            </div>
          </div>
          {!isLast && (
            <div className={\`flex-1 h-0.5 mx-4 \${
              isCompleted ? 'bg-success' : 'bg-muted'
            }\`} />
          )}
        </div>
      );
    })}
  </div>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Step indicator with status tracking and descriptions</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const StepIndicator = ({ steps, currentStep }) => (
  <div className="flex items-center justify-between">
    {steps.map((step, index) => {
      const isCompleted = step.status === 'completed';
      const isCurrent = step.status === 'current';
      const isLast = index === steps.length - 1;

      return (
        <div key={step.id} className="flex items-center flex-1">
          <div className="flex flex-col items-center">
            <div className={\`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors \${
              isCompleted 
                ? 'bg-success border-success text-success-foreground' 
                : isCurrent 
                  ? 'bg-primary border-primary text-primary-foreground'
                  : 'bg-background border-muted-foreground text-muted-foreground'
            }\`}>
              {isCompleted ? (
                <Check className="h-5 w-5" />
              ) : (
                <span className="text-sm font-semibold">{step.id}</span>
              )}
            </div>
            <div className="mt-2 text-center">
              <p className={\`text-sm font-medium \${
                isCurrent ? 'text-primary' : isCompleted ? 'text-success' : 'text-muted-foreground'
              }\`}>
                {step.label}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {step.description}
              </p>
            </div>
          </div>
          {!isLast && (
            <div className={\`flex-1 h-0.5 mx-4 \${
              isCompleted ? 'bg-success' : 'bg-muted'
            }\`} />
          )}
        </div>
      );
    })}
  </div>
);`, 'step-indicator-code')}
                    >
                      {copiedCode === 'step-indicator-code' ? (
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
              Guidelines for effective navigation design and user experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Navigation Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Keep navigation consistent across all pages</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use clear, descriptive labels for navigation items</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide visual feedback for current location</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Implement responsive navigation for mobile devices</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use icons to enhance recognition and usability</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Step Indicators</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Show progress clearly with visual indicators</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Allow users to navigate between completed steps</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear descriptions for each step</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent colors for different states</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include validation feedback at each step</span>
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
                    <h5 className="font-medium font-display">Dashboard Navigation</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Quick access to key trading functions</li>
                    <li>• Real-time data indicators</li>
                    <li>• Market status visibility</li>
                    <li>• Account balance prominence</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Target className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Order Processes</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Clear step-by-step guidance</li>
                    <li>• Validation at each stage</li>
                    <li>• Easy cancellation options</li>
                    <li>• Progress saving capabilities</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <ChevronRight className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Breadcrumbs</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show trading context clearly</li>
                    <li>• Include relevant symbols/assets</li>
                    <li>• Enable quick navigation back</li>
                    <li>• Maintain session state</li>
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
                <li>• Ensure keyboard navigation support for all interactive elements</li>
                <li>• Use proper ARIA labels and roles for screen readers</li>
                <li>• Maintain sufficient color contrast for all text and indicators</li>
                <li>• Provide alternative text for icon-only navigation elements</li>
                <li>• Include skip links for users with assistive technologies</li>
                <li>• Test navigation with screen readers and keyboard-only users</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}