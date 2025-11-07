import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Info,
  X,
  Copy,
  CheckCircle2,
  Eye,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  Clock,
  Bell,
  Shield,
  Zap,
  Target,
  Activity,
  FileText,
  Settings,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Download,
  Upload,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ChevronRight,
  Lightbulb,
  HelpCircle,
  Star,
  Heart,
  Bookmark
} from 'lucide-react';
import { useState } from 'react';

export function AlertsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const dismissAlert = (alertId: string) => {
    setDismissedAlerts(prev => new Set([...prev, alertId]));
  };

  // Alert variants based on mTrade semantic colors
  const alertVariants = [
    {
      type: 'success',
      title: 'Success Alert',
      description: 'Your order has been executed successfully',
      icon: CheckCircle,
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20',
      textColor: 'text-success',
      iconColor: 'text-success'
    },
    {
      type: 'info',
      title: 'Information Alert',
      description: 'Market data is delayed by 15 minutes',
      icon: Info,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-900',
      iconColor: 'text-blue-600'
    },
    {
      type: 'warning',
      title: 'Warning Alert',
      description: 'Your account balance is running low',
      icon: AlertTriangle,
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20',
      textColor: 'text-warning-foreground',
      iconColor: 'text-warning'
    },
    {
      type: 'error',
      title: 'Error Alert',
      description: 'Failed to connect to trading server',
      icon: AlertCircle,
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive/20',
      textColor: 'text-destructive-foreground',
      iconColor: 'text-destructive'
    }
  ];

  // Trading-specific alert examples
  const tradingAlerts = [
    {
      id: 'profit-alert',
      type: 'success',
      title: 'Profitable Trade Executed',
      description: 'Your AAPL position has been closed with a profit of $1,234.56 (+12.5%)',
      icon: TrendingUp,
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20',
      textColor: 'text-success',
      iconColor: 'text-success',
      hasAction: true,
      actionText: 'View Details',
      actionIcon: BarChart3
    },
    {
      id: 'loss-alert',
      type: 'error',
      title: 'Stop Loss Triggered',
      description: 'Your TSLA position was closed due to stop loss at $245.67 (-$567.89)',
      icon: TrendingDown,
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive/20',
      textColor: 'text-destructive-foreground',
      iconColor: 'text-destructive',
      hasAction: true,
      actionText: 'Review Trade',
      actionIcon: FileText
    },
    {
      id: 'margin-warning',
      type: 'warning',
      title: 'Margin Call Warning',
      description: 'Your account is approaching margin requirements. Current equity: $15,430.50',
      icon: AlertTriangle,
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20',
      textColor: 'text-warning-foreground',
      iconColor: 'text-warning',
      hasAction: true,
      actionText: 'Add Funds',
      actionIcon: Plus,
      hasSecondaryAction: true,
      secondaryActionText: 'Close Positions',
      secondaryActionIcon: Minus
    },
    {
      id: 'price-alert',
      type: 'info',
      title: 'Price Alert Triggered',
      description: 'GOOGL has reached your target price of $2,850.00. Current price: $2,851.23',
      icon: Target,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-900',
      iconColor: 'text-blue-600',
      hasAction: true,
      actionText: 'Trade Now',
      actionIcon: Zap
    },
    {
      id: 'market-hours',
      type: 'info',
      title: 'Market Closing Soon',
      description: 'Regular trading hours end in 30 minutes. After-hours trading will continue until 8:00 PM EST.',
      icon: Clock,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-900',
      iconColor: 'text-blue-600',
      multiline: true,
      hasAction: false
    },
    {
      id: 'system-maintenance',
      type: 'warning',
      title: 'Scheduled Maintenance',
      description: 'Our trading platform will undergo scheduled maintenance tonight from 2:00 AM to 4:00 AM EST. During this time, you may experience limited functionality.',
      icon: Settings,
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20',
      textColor: 'text-warning-foreground',
      iconColor: 'text-warning',
      multiline: true,
      hasAction: true,
      actionText: 'Learn More',
      actionIcon: ExternalLink,
      hasSecondaryAction: true,
      secondaryActionText: 'Set Reminder',
      secondaryActionIcon: Bell
    }
  ];

  // Alert with links examples
  const alertsWithLinks = [
    {
      id: 'earnings-alert',
      type: 'info',
      title: 'Earnings Report Available',
      description: (
        <span>
          Apple Inc. (AAPL) has released their Q4 earnings report. 
          <a href="#" className="text-primary hover:underline ml-1 font-medium">
            View full report
          </a> or 
          <a href="#" className="text-primary hover:underline ml-1 font-medium">
            read our analysis
          </a>.
        </span>
      ),
      icon: FileText,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-900',
      iconColor: 'text-blue-600'
    },
    {
      id: 'security-alert',
      type: 'warning',
      title: 'Security Notice',
      description: (
        <span>
          We detected a login from a new device. If this wasn't you, please 
          <a href="#" className="text-primary hover:underline ml-1 font-medium">
            secure your account
          </a> immediately or 
          <a href="#" className="text-primary hover:underline ml-1 font-medium">
            contact support
          </a>.
        </span>
      ),
      icon: Shield,
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20',
      textColor: 'text-warning-foreground',
      iconColor: 'text-warning'
    }
  ];

  const CustomAlert = ({ alert, isDismissible = false, onDismiss }: { alert: any, isDismissible?: boolean, onDismiss?: () => void }) => {
    const IconComponent = alert.icon;
    const ActionIcon = alert.actionIcon;
    const SecondaryActionIcon = alert.secondaryActionIcon;

    if (isDismissible && dismissedAlerts.has(alert.id)) {
      return null;
    }

    return (
      <div className={`relative rounded-lg border p-4 ${alert.bgColor} ${alert.borderColor}`}>
        <div className="flex items-start space-x-3">
          <IconComponent className={`h-5 w-5 mt-0.5 flex-shrink-0 ${alert.iconColor}`} />
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className={`font-semibold font-display ${alert.textColor}`}>
                  {alert.title}
                </h4>
                <div className={`text-sm font-body ${alert.textColor}`}>
                  {alert.description}
                </div>
              </div>
              {isDismissible && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onDismiss}
                  className="h-6 w-6 p-0 hover:bg-background/20"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            
            {(alert.hasAction || alert.hasSecondaryAction) && (
              <div className="flex items-center space-x-3 pt-2">
                {alert.hasAction && (
                  <Button size="sm" className="btn-primary">
                    {ActionIcon && <ActionIcon className="h-4 w-4 mr-2" />}
                    {alert.actionText}
                  </Button>
                )}
                {alert.hasSecondaryAction && (
                  <Button size="sm" variant="outline">
                    {SecondaryActionIcon && <SecondaryActionIcon className="h-4 w-4 mr-2" />}
                    {alert.secondaryActionText}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const ShadcnAlert = ({ variant, title, description, icon: IconComponent }: { variant: any, title: string, description: string, icon: any }) => (
    <Alert className={variant === 'destructive' ? 'border-destructive/50 text-destructive-foreground dark:border-destructive [&>svg]:text-destructive' : ''}>
      <IconComponent className="h-4 w-4" />
      <AlertTitle className="font-display">{title}</AlertTitle>
      <AlertDescription className="font-body">{description}</AlertDescription>
    </Alert>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AlertTriangle className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Alerts</h1>
            <p className="text-muted-foreground font-body">System notifications and user feedback components</p>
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
                <div className="flex items-center justify-center w-12 h-12 bg-success/10 rounded-lg mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-success" />
                </div>
                <h3 className="font-semibold font-display mb-2">Success</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Positive outcomes and confirmations
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3">
                  <Info className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold font-display mb-2">Information</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Neutral information and updates
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-warning/10 rounded-lg mx-auto mb-3">
                  <AlertTriangle className="h-6 w-6 text-warning" />
                </div>
                <h3 className="font-semibold font-display mb-2">Warning</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Caution and attention required
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-destructive/10 rounded-lg mx-auto mb-3">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-semibold font-display mb-2">Error</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Errors and critical issues
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Basic Alert Variants */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Lightbulb className="h-5 w-5 mr-2 text-primary" />
              Basic Alert Variants
            </CardTitle>
            <CardDescription className="font-body">
              Standard alert types using mTrade semantic colors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid gap-4">
                {alertVariants.map((alert) => (
                  <CustomAlert key={alert.type} alert={alert} />
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">shadcn/ui Alert Components</h4>
                <div className="grid gap-4">
                  <ShadcnAlert
                    variant="default"
                    title="Heads up!"
                    description="You can add components to your app using the cli."
                    icon={Info}
                  />
                  <ShadcnAlert
                    variant="destructive"
                    title="Error"
                    description="Your session has expired. Please log in again."
                    icon={AlertCircle}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Implementation Code</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Alert className="bg-success/10 border-success/20">
  <CheckCircle className="h-4 w-4 text-success" />
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>
    Your order has been executed successfully.
  </AlertDescription>
</Alert>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic success alert with custom styling</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Alert className="bg-success/10 border-success/20">
  <CheckCircle className="h-4 w-4 text-success" />
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>
    Your order has been executed successfully.
  </AlertDescription>
</Alert>`, 'basic-alert')}
                    >
                      {copiedCode === 'basic-alert' ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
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

      {/* Trading Context Alerts */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <BarChart3 className="h-5 w-5 mr-2 text-primary" />
              Trading Context Alerts
            </CardTitle>
            <CardDescription className="font-body">
              Financial and trading-specific alert examples with actions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tradingAlerts.map((alert) => (
                <CustomAlert key={alert.id} alert={alert} />
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Dismissible Alerts */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <X className="h-5 w-5 mr-2 text-primary" />
              Dismissible Alerts
            </CardTitle>
            <CardDescription className="font-body">
              Alerts that can be closed by the user with a close button
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {tradingAlerts.slice(0, 3).map((alert) => (
                <CustomAlert 
                  key={`dismissible-${alert.id}`} 
                  alert={{...alert, id: `dismissible-${alert.id}`}} 
                  isDismissible={true}
                  onDismiss={() => dismissAlert(`dismissible-${alert.id}`)}
                />
              ))}
              
              {dismissedAlerts.size > 0 && (
                <div className="p-4 bg-muted/30 rounded-lg border border-border">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">
                      {dismissedAlerts.size} alert(s) dismissed
                    </p>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => setDismissedAlerts(new Set())}
                    >
                      Restore All
                    </Button>
                  </div>
                </div>
              )}

              <Separator className="my-6" />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Dismissible Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const [dismissed, setDismissed] = useState(false);

if (dismissed) return null;

return (
  <Alert className="relative">
    <CheckCircle className="h-4 w-4" />
    <AlertTitle>Success!</AlertTitle>
    <AlertDescription>Your action was completed.</AlertDescription>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setDismissed(true)}
      className="absolute top-2 right-2 h-6 w-6 p-0"
    >
      <X className="h-4 w-4" />
    </Button>
  </Alert>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Dismissible alert with state management</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const [dismissed, setDismissed] = useState(false);

if (dismissed) return null;

return (
  <Alert className="relative">
    <CheckCircle className="h-4 w-4" />
    <AlertTitle>Success!</AlertTitle>
    <AlertDescription>Your action was completed.</AlertDescription>
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setDismissed(true)}
      className="absolute top-2 right-2 h-6 w-6 p-0"
    >
      <X className="h-4 w-4" />
    </Button>
  </Alert>
);`, 'dismissible-code')}
                    >
                      {copiedCode === 'dismissible-code' ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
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

      {/* Alerts with Links */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ExternalLink className="h-5 w-5 mr-2 text-primary" />
              Alerts with Links
            </CardTitle>
            <CardDescription className="font-body">
              Alerts containing interactive links and external references
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alertsWithLinks.map((alert) => (
                <CustomAlert key={alert.id} alert={alert} />
              ))}

              <Separator className="my-6" />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Links Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<AlertDescription>
  Apple Inc. (AAPL) has released their Q4 earnings report. 
  <a href="#" className="text-primary hover:underline ml-1 font-medium">
    View full report
  </a> or 
  <a href="#" className="text-primary hover:underline ml-1 font-medium">
    read our analysis
  </a>.
</AlertDescription>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Alert with inline links using primary color</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<AlertDescription>
  Apple Inc. (AAPL) has released their Q4 earnings report. 
  <a href="#" className="text-primary hover:underline ml-1 font-medium">
    View full report
  </a> or 
  <a href="#" className="text-primary hover:underline ml-1 font-medium">
    read our analysis
  </a>.
</AlertDescription>`, 'links-code')}
                    >
                      {copiedCode === 'links-code' ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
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

      {/* Multi-line Alerts with CTAs */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Multi-line Alerts with CTAs
            </CardTitle>
            <CardDescription className="font-body">
              Complex alerts with detailed content and multiple call-to-action buttons
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Account Verification Alert */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg flex-shrink-0">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold font-display text-blue-900 mb-2">
                        Complete Your Account Verification
                      </h4>
                      <p className="text-blue-800 font-body mb-3">
                        To unlock full trading capabilities and increase your daily limits, please complete your account verification. 
                        This process typically takes 1-2 business days and requires uploading a government-issued ID and proof of address.
                      </p>
                      <div className="bg-blue-100 border border-blue-300 rounded-lg p-3 mb-4">
                        <h5 className="font-medium font-display text-blue-900 mb-2">Current Limitations:</h5>
                        <ul className="text-sm text-blue-800 font-body space-y-1">
                          <li>• Daily trading limit: $1,000</li>
                          <li>• Withdrawal limit: $500 per day</li>
                          <li>• Options trading: Not available</li>
                          <li>• Margin trading: Not available</li>
                        </ul>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="btn-primary">
                        <Upload className="h-4 w-4 mr-2" />
                        Start Verification
                      </Button>
                      <Button variant="outline">
                        <HelpCircle className="h-4 w-4 mr-2" />
                        Learn More
                      </Button>
                      <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                        <Clock className="h-4 w-4 mr-2" />
                        Remind Me Later
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Portfolio Rebalancing Alert */}
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-warning/20 rounded-lg flex-shrink-0">
                    <BarChart3 className="h-6 w-6 text-warning" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold font-display text-warning-foreground mb-2">
                        Portfolio Rebalancing Recommended
                      </h4>
                      <p className="text-warning-foreground font-body mb-3">
                        Your portfolio allocation has drifted significantly from your target allocation due to recent market movements. 
                        Consider rebalancing to maintain your desired risk profile and investment strategy.
                      </p>
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div className="bg-background/50 border border-warning/30 rounded-lg p-3">
                          <h5 className="font-medium font-display text-warning-foreground mb-2">Current Allocation</h5>
                          <div className="space-y-1 text-sm font-body">
                            <div className="flex justify-between">
                              <span>Stocks:</span>
                              <span className="font-medium">75% (Target: 60%)</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Bonds:</span>
                              <span className="font-medium">15% (Target: 30%)</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Cash:</span>
                              <span className="font-medium">10% (Target: 10%)</span>
                            </div>
                          </div>
                        </div>
                        <div className="bg-background/50 border border-warning/30 rounded-lg p-3">
                          <h5 className="font-medium font-display text-warning-foreground mb-2">Recommended Actions</h5>
                          <div className="space-y-1 text-sm font-body">
                            <div className="flex justify-between">
                              <span>Sell Stocks:</span>
                              <span className="font-medium text-destructive">-$3,750</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Buy Bonds:</span>
                              <span className="font-medium text-success">+$3,750</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Estimated Cost:</span>
                              <span className="font-medium">$12.50</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="btn-primary">
                        <Target className="h-4 w-4 mr-2" />
                        Auto-Rebalance Now
                      </Button>
                      <Button variant="outline">
                        <Edit className="h-4 w-4 mr-2" />
                        Manual Rebalance
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download Report
                      </Button>
                      <Button variant="ghost" className="text-warning hover:text-warning/80">
                        <X className="h-4 w-4 mr-2" />
                        Dismiss
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Market Volatility Alert */}
              <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex items-center justify-center w-12 h-12 bg-destructive/20 rounded-lg flex-shrink-0">
                    <Activity className="h-6 w-6 text-destructive" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold font-display text-destructive-foreground mb-2">
                        High Market Volatility Detected
                      </h4>
                      <p className="text-destructive-foreground font-body mb-3">
                        The market is experiencing unusually high volatility today. The VIX has increased by 45% and several of your 
                        positions may be affected. Consider reviewing your risk management strategy and stop-loss orders.
                      </p>
                      <div className="bg-background/50 border border-destructive/30 rounded-lg p-4 mb-4">
                        <h5 className="font-medium font-display text-destructive-foreground mb-3">Affected Positions</h5>
                        <div className="space-y-2">
                          {[
                            { symbol: 'AAPL', change: '-3.2%', value: '$14,750' },
                            { symbol: 'TSLA', change: '-7.8%', value: '$8,230' },
                            { symbol: 'NVDA', change: '-5.1%', value: '$12,100' }
                          ].map((position) => (
                            <div key={position.symbol} className="flex items-center justify-between text-sm font-body">
                              <span className="font-medium text-destructive-foreground">{position.symbol}</span>
                              <div className="flex items-center space-x-3">
                                <span className="text-destructive">{position.change}</span>
                                <span className="text-destructive-foreground">{position.value}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="btn-primary">
                        <Eye className="h-4 w-4 mr-2" />
                        Review Positions
                      </Button>
                      <Button variant="outline">
                        <Shield className="h-4 w-4 mr-2" />
                        Update Stop Losses
                      </Button>
                      <Button variant="outline">
                        <Bell className="h-4 w-4 mr-2" />
                        Set Alerts
                      </Button>
                      <Button variant="ghost" className="text-destructive hover:text-destructive/80">
                        <Share className="h-4 w-4 mr-2" />
                        Share Analysis
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Multi-line Alert Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
  <div className="flex items-start space-x-4">
    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg flex-shrink-0">
      <Shield className="h-6 w-6 text-blue-600" />
    </div>
    <div className="flex-1 space-y-4">
      <div>
        <h4 className="text-lg font-semibold font-display text-blue-900 mb-2">
          Alert Title
        </h4>
        <p className="text-blue-800 font-body mb-3">
          Detailed alert description with multiple lines of content...
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button className="btn-primary">
          <Upload className="h-4 w-4 mr-2" />
          Primary Action
        </Button>
        <Button variant="outline">
          <HelpCircle className="h-4 w-4 mr-2" />
          Secondary Action
        </Button>
      </div>
    </div>
  </div>
</div>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Complex alert with multiple CTAs and detailed content</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
  <div className="flex items-start space-x-4">
    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg flex-shrink-0">
      <Shield className="h-6 w-6 text-blue-600" />
    </div>
    <div className="flex-1 space-y-4">
      <div>
        <h4 className="text-lg font-semibold font-display text-blue-900 mb-2">
          Alert Title
        </h4>
        <p className="text-blue-800 font-body mb-3">
          Detailed alert description with multiple lines of content...
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button className="btn-primary">
          <Upload className="h-4 w-4 mr-2" />
          Primary Action
        </Button>
        <Button variant="outline">
          <HelpCircle className="h-4 w-4 mr-2" />
          Secondary Action
        </Button>
      </div>
    </div>
  </div>
</div>`, 'multiline-code')}
                    >
                      {copiedCode === 'multiline-code' ? (
                        <CheckCircle2 className="h-4 w-4 text-success" />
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
              <CheckCircle className="h-5 w-5 mr-2 text-primary" />
              Best Practices
            </CardTitle>
            <CardDescription className="font-body">
              Guidelines for effective alert design and implementation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Content Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use clear, concise language that users can quickly understand</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include specific details when relevant (amounts, times, etc.)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide actionable next steps when appropriate</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent terminology across all alerts</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Avoid technical jargon unless necessary</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use appropriate semantic colors for different alert types</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include relevant icons to improve visual recognition</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Ensure sufficient contrast for accessibility</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide dismiss options for non-critical alerts</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Position alerts prominently but not intrusively</span>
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
                    <h5 className="font-medium font-display">Profit Alerts</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show exact profit amounts</li>
                    <li>• Include percentage gains</li>
                    <li>• Provide quick action buttons</li>
                    <li>• Link to detailed analysis</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingDown className="h-5 w-5 text-destructive" />
                    <h5 className="font-medium font-display">Loss Alerts</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Clearly state loss amounts</li>
                    <li>• Explain trigger conditions</li>
                    <li>• Offer risk management options</li>
                    <li>• Provide educational resources</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Risk Alerts</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Highlight urgency level</li>
                    <li>• Explain potential consequences</li>
                    <li>• Provide immediate actions</li>
                    <li>• Include contact information</li>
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