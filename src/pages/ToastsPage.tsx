import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { 
  Bell,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Info,
  X,
  Copy,
  CheckCircle2,
  Eye,
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  User,
  Mail,
  Settings,
  Download,
  Upload,
  Zap,
  Clock,
  Calendar,
  Star,
  Heart,
  Bookmark,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  RefreshCw,
  ExternalLink,
  FileText,
  Image,
  Video,
  Music,
  Package,
  Truck,
  CreditCard,
  Wallet,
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
  Target
} from 'lucide-react';
import { useState } from 'react';

export function ToastsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Toast examples organized by type
  const toastExamples = [
    {
      category: 'Basic Toasts',
      description: 'Standard notification types for common user feedback',
      toasts: [
        {
          name: 'Success Toast',
          description: 'Positive confirmation messages',
          icon: CheckCircle,
          iconColor: 'text-success',
          badgeVariant: 'success' as const,
          action: () => toast.success("Order executed successfully!", {
            description: "Your AAPL buy order for 100 shares has been completed.",
            style: {
              background: 'hsl(var(--success) / 0.1)',
              borderColor: 'hsl(var(--success) / 0.2)',
              color: 'hsl(142, 76%, 25%)', // Dark green for better readability
            },
            icon: <CheckCircle className="h-4 w-4 text-success" />,
          }),
          code: `toast.success("Order executed successfully!", {
  description: "Your AAPL buy order for 100 shares has been completed.",
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: 'hsl(142, 76%, 25%)', // Dark green for readability
  },
  icon: <CheckCircle className="h-4 w-4 text-success" />,
});`
        },
        {
          name: 'Error Toast',
          description: 'Error messages and failures',
          icon: AlertCircle,
          iconColor: 'text-destructive',
          badgeVariant: 'destructive' as const,
          action: () => toast.error("Order failed", {
            description: "Insufficient funds to complete the transaction.",
            style: {
              background: 'hsl(var(--destructive) / 0.1)',
              borderColor: 'hsl(var(--destructive) / 0.2)',
              color: 'hsl(0, 84%, 35%)', // Dark red for better readability
            },
            icon: <AlertCircle className="h-4 w-4 text-destructive" />,
          }),
          code: `toast.error("Order failed", {
  description: "Insufficient funds to complete the transaction.",
  style: {
    background: 'hsl(var(--destructive) / 0.1)',
    borderColor: 'hsl(var(--destructive) / 0.2)',
    color: 'hsl(0, 84%, 35%)', // Dark red for readability
  },
  icon: <AlertCircle className="h-4 w-4 text-destructive" />,
});`
        },
        {
          name: 'Warning Toast',
          description: 'Caution and attention messages',
          icon: AlertTriangle,
          iconColor: 'text-warning',
          badgeVariant: 'warning' as const,
          action: () => toast.warning("Market volatility detected", {
            description: "Consider reviewing your stop-loss orders.",
            style: {
              background: 'hsl(var(--warning) / 0.1)',
              borderColor: 'hsl(var(--warning) / 0.2)',
              color: 'hsl(45, 93%, 25%)', // Dark orange for better readability
            },
            icon: <AlertTriangle className="h-4 w-4 text-warning" />,
          }),
          code: `toast.warning("Market volatility detected", {
  description: "Consider reviewing your stop-loss orders.",
  style: {
    background: 'hsl(var(--warning) / 0.1)',
    borderColor: 'hsl(var(--warning) / 0.2)',
    color: 'hsl(45, 93%, 25%)', // Dark orange for readability
  },
  icon: <AlertTriangle className="h-4 w-4 text-warning" />,
});`
        },
        {
          name: 'Info Toast',
          description: 'Informational messages',
          icon: Info,
          iconColor: 'text-blue-600',
          badgeVariant: 'outline' as const,
          action: () => toast.info("Market update", {
            description: "NYSE will close early today at 1:00 PM EST.",
            style: {
              background: 'hsl(200, 95%, 95%)',
              borderColor: 'hsl(200, 95%, 80%)',
              color: 'hsl(200, 95%, 20%)', // Dark blue for readability
            },
            icon: <Info className="h-4 w-4 text-blue-600" />,
          }),
          code: `toast.info("Market update", {
  description: "NYSE will close early today at 1:00 PM EST.",
  style: {
    background: 'hsl(200, 95%, 95%)',
    borderColor: 'hsl(200, 95%, 80%)',
    color: 'hsl(200, 95%, 20%)', // Dark blue for readability
  },
  icon: <Info className="h-4 w-4 text-blue-600" />,
});`
        }
      ]
    },
    {
      category: 'Loading Toasts',
      description: 'Progress and loading state notifications',
      toasts: [
        {
          name: 'Loading Toast',
          description: 'Show loading state',
          icon: RefreshCw,
          iconColor: 'text-primary',
          badgeVariant: 'default' as const,
          action: () => {
            const loadingToast = toast.loading("Processing order...", {
              description: "Please wait while we execute your trade.",
              style: {
                background: 'hsl(var(--primary) / 0.1)',
                borderColor: 'hsl(var(--primary) / 0.2)',
                color: 'hsl(207, 84%, 25%)', // Dark blue for readability
              },
              icon: <RefreshCw className="h-4 w-4 text-primary animate-spin" />,
            });
            setTimeout(() => {
              toast.success("Order completed!", {
                id: loadingToast,
                description: "Your trade has been executed successfully.",
                style: {
                  background: 'hsl(var(--success) / 0.1)',
                  borderColor: 'hsl(var(--success) / 0.2)',
                  color: 'hsl(142, 76%, 25%)', // Dark green for readability
                },
                icon: <CheckCircle className="h-4 w-4 text-success" />,
              });
            }, 3000);
          },
          code: `const loadingToast = toast.loading("Processing order...", {
  description: "Please wait while we execute your trade.",
  style: {
    background: 'hsl(var(--primary) / 0.1)',
    borderColor: 'hsl(var(--primary) / 0.2)',
    color: 'hsl(207, 84%, 25%)', // Dark blue for readability
  },
  icon: <RefreshCw className="h-4 w-4 text-primary animate-spin" />,
});

// Later update to success
toast.success("Order completed!", {
  id: loadingToast,
  description: "Your trade has been executed successfully.",
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: 'hsl(142, 76%, 25%)', // Dark green for readability
  },
  icon: <CheckCircle className="h-4 w-4 text-success" />,
});`
        },
        {
          name: 'Promise Toast',
          description: 'Handle async operations',
          icon: Clock,
          iconColor: 'text-blue-600',
          badgeVariant: 'outline' as const,
          action: () => {
            const myPromise = new Promise((resolve) => 
              setTimeout(() => resolve({ name: 'Portfolio sync' }), 2000)
            );
            
            toast.promise(myPromise, {
              loading: 'Syncing portfolio...',
              success: (data: any) => `${data.name} completed successfully!`,
              error: 'Sync failed. Please try again.',
              style: {
                background: 'hsl(var(--card))',
                borderColor: 'hsl(var(--border))',
                color: 'hsl(var(--card-foreground))',
              },
            });
          },
          code: `const myPromise = new Promise((resolve) => 
  setTimeout(() => resolve({ name: 'Portfolio sync' }), 2000)
);

toast.promise(myPromise, {
  loading: 'Syncing portfolio...',
  success: (data) => \`\${data.name} completed successfully!\`,
  error: 'Sync failed. Please try again.',
  style: {
    background: 'hsl(var(--card))',
    borderColor: 'hsl(var(--border))',
    color: 'hsl(var(--card-foreground))',
  },
});`
        }
      ]
    },
    {
      category: 'Action Toasts',
      description: 'Toasts with interactive buttons and actions',
      toasts: [
        {
          name: 'Action Toast',
          description: 'Toast with action button',
          icon: Zap,
          iconColor: 'text-primary',
          badgeVariant: 'default' as const,
          action: () => toast.success("Trade executed", {
            description: "AAPL shares purchased successfully.",
            style: {
              background: 'hsl(var(--success) / 0.1)',
              borderColor: 'hsl(var(--success) / 0.2)',
              color: 'hsl(142, 76%, 25%)', // Dark green for readability
            },
            icon: <CheckCircle className="h-4 w-4 text-success" />,
            action: {
              label: "View Details",
              onClick: () => toast.info("Opening trade details..."),
            },
          }),
          code: `toast.success("Trade executed", {
  description: "AAPL shares purchased successfully.",
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: 'hsl(142, 76%, 25%)', // Dark green for readability
  },
  icon: <CheckCircle className="h-4 w-4 text-success" />,
  action: {
    label: "View Details",
    onClick: () => toast.info("Opening trade details..."),
  },
});`
        },
        {
          name: 'Undo Toast',
          description: 'Reversible action notification',
          icon: RefreshCw,
          iconColor: 'text-warning',
          badgeVariant: 'warning' as const,
          action: () => toast.success("Position closed", {
            description: "Your GOOGL position has been sold.",
            style: {
              background: 'hsl(var(--success) / 0.1)',
              borderColor: 'hsl(var(--success) / 0.2)',
              color: 'hsl(142, 76%, 25%)', // Dark green for readability
            },
            icon: <CheckCircle className="h-4 w-4 text-success" />,
            action: {
              label: "Undo",
              onClick: () => toast.info("Position restored", {
                style: {
                  background: 'hsl(200, 95%, 95%)',
                  borderColor: 'hsl(200, 95%, 80%)',
                  color: 'hsl(200, 95%, 20%)', // Dark blue for readability
                },
                icon: <RefreshCw className="h-4 w-4 text-blue-600" />,
              }),
            },
          }),
          code: `toast.success("Position closed", {
  description: "Your GOOGL position has been sold.",
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: 'hsl(142, 76%, 25%)', // Dark green for readability
  },
  icon: <CheckCircle className="h-4 w-4 text-success" />,
  action: {
    label: "Undo",
    onClick: () => toast.info("Position restored"),
  },
});`
        },
        {
          name: 'Dismiss Toast',
          description: 'Custom dismiss behavior',
          icon: X,
          iconColor: 'text-muted-foreground',
          badgeVariant: 'outline' as const,
          action: () => toast("Custom notification", {
            description: "This toast can be manually dismissed.",
            duration: Infinity,
            style: {
              background: 'hsl(var(--card))',
              borderColor: 'hsl(var(--border))',
              color: 'hsl(var(--card-foreground))',
            },
            icon: <Bell className="h-4 w-4 text-primary" />,
            action: {
              label: "Dismiss",
              onClick: () => {},
            },
          }),
          code: `toast("Custom notification", {
  description: "This toast can be manually dismissed.",
  duration: Infinity,
  style: {
    background: 'hsl(var(--card))',
    borderColor: 'hsl(var(--border))',
    color: 'hsl(var(--card-foreground))',
  },
  icon: <Bell className="h-4 w-4 text-primary" />,
  action: {
    label: "Dismiss",
    onClick: () => {},
  },
});`
        }
      ]
    },
    {
      category: 'Trading Context',
      description: 'Financial and trading-specific toast notifications',
      toasts: [
        {
          name: 'Price Alert',
          description: 'Stock price notifications',
          icon: Target,
          iconColor: 'text-blue-600',
          badgeVariant: 'outline' as const,
          action: () => toast.info("Price Alert Triggered", {
            description: "AAPL has reached your target price of $150.00",
            style: {
              background: 'hsl(200, 95%, 95%)',
              borderColor: 'hsl(200, 95%, 80%)',
              color: 'hsl(200, 95%, 20%)', // Dark blue for readability
            },
            icon: <Target className="h-4 w-4 text-blue-600" />,
            action: {
              label: "Trade Now",
              onClick: () => toast.success("Opening trade dialog...", {
                style: {
                  background: 'hsl(var(--success) / 0.1)',
                  borderColor: 'hsl(var(--success) / 0.2)',
                  color: 'hsl(142, 76%, 25%)', // Dark green for readability
                },
                icon: <CheckCircle className="h-4 w-4 text-success" />,
              }),
            },
          }),
          code: `toast.info("Price Alert Triggered", {
  description: "AAPL has reached your target price of $150.00",
  style: {
    background: 'hsl(200, 95%, 95%)',
    borderColor: 'hsl(200, 95%, 80%)',
    color: 'hsl(200, 95%, 20%)', // Dark blue for readability
  },
  icon: <Target className="h-4 w-4 text-blue-600" />,
  action: {
    label: "Trade Now",
    onClick: () => toast.success("Opening trade dialog..."),
  },
});`
        },
        {
          name: 'Portfolio Update',
          description: 'Portfolio performance notifications',
          icon: TrendingUp,
          iconColor: 'text-success',
          badgeVariant: 'success' as const,
          action: () => toast.success("Portfolio Milestone", {
            description: "Your portfolio has reached $100,000! (+12.5% this year)",
            style: {
              background: 'hsl(var(--success) / 0.1)',
              borderColor: 'hsl(var(--success) / 0.2)',
              color: 'hsl(142, 76%, 25%)', // Dark green for readability
            },
            icon: <TrendingUp className="h-4 w-4 text-success" />,
            action: {
              label: "View Report",
              onClick: () => toast.info("Generating performance report...", {
                style: {
                  background: 'hsl(200, 95%, 95%)',
                  borderColor: 'hsl(200, 95%, 80%)',
                  color: 'hsl(200, 95%, 20%)', // Dark blue for readability
                },
                icon: <BarChart3 className="h-4 w-4 text-blue-600" />,
              }),
            },
          }),
          code: `toast.success("Portfolio Milestone", {
  description: "Your portfolio has reached $100,000! (+12.5% this year)",
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: 'hsl(142, 76%, 25%)', // Dark green for readability
  },
  icon: <TrendingUp className="h-4 w-4 text-success" />,
  action: {
    label: "View Report",
    onClick: () => toast.info("Generating performance report..."),
  },
});`
        },
        {
          name: 'Market News',
          description: 'Important market updates',
          icon: BarChart3,
          iconColor: 'text-warning',
          badgeVariant: 'warning' as const,
          action: () => toast.warning("Market Alert", {
            description: "High volatility detected in tech sector. VIX up 15%.",
            style: {
              background: 'hsl(var(--warning) / 0.1)',
              borderColor: 'hsl(var(--warning) / 0.2)',
              color: 'hsl(45, 93%, 25%)', // Dark orange for readability
            },
            icon: <AlertTriangle className="h-4 w-4 text-warning" />,
            action: {
              label: "Read More",
              onClick: () => toast.info("Opening market analysis...", {
                style: {
                  background: 'hsl(200, 95%, 95%)',
                  borderColor: 'hsl(200, 95%, 80%)',
                  color: 'hsl(200, 95%, 20%)', // Dark blue for readability
                },
                icon: <BarChart3 className="h-4 w-4 text-blue-600" />,
              }),
            },
          }),
          code: `toast.warning("Market Alert", {
  description: "High volatility detected in tech sector. VIX up 15%.",
  style: {
    background: 'hsl(var(--warning) / 0.1)',
    borderColor: 'hsl(var(--warning) / 0.2)',
    color: 'hsl(45, 93%, 25%)', // Dark orange for readability
  },
  icon: <AlertTriangle className="h-4 w-4 text-warning" />,
  action: {
    label: "Read More",
    onClick: () => toast.info("Opening market analysis..."),
  },
});`
        },
        {
          name: 'Risk Management',
          description: 'Risk and compliance notifications',
          icon: Shield,
          iconColor: 'text-destructive',
          badgeVariant: 'destructive' as const,
          action: () => toast.error("Risk Limit Exceeded", {
            description: "Daily loss limit reached. Trading restricted until tomorrow.",
            style: {
              background: 'hsl(var(--destructive) / 0.1)',
              borderColor: 'hsl(var(--destructive) / 0.2)',
              color: 'hsl(0, 84%, 35%)', // Dark red for readability
            },
            icon: <AlertCircle className="h-4 w-4 text-destructive" />,
            action: {
              label: "Contact Support",
              onClick: () => toast.info("Opening support chat...", {
                style: {
                  background: 'hsl(200, 95%, 95%)',
                  borderColor: 'hsl(200, 95%, 80%)',
                  color: 'hsl(200, 95%, 20%)', // Dark blue for readability
                },
                icon: <MessageSquare className="h-4 w-4 text-blue-600" />,
              }),
            },
          }),
          code: `toast.error("Risk Limit Exceeded", {
  description: "Daily loss limit reached. Trading restricted until tomorrow.",
  style: {
    background: 'hsl(var(--destructive) / 0.1)',
    borderColor: 'hsl(var(--destructive) / 0.2)',
    color: 'hsl(0, 84%, 35%)', // Dark red for readability
  },
  icon: <AlertCircle className="h-4 w-4 text-destructive" />,
  action: {
    label: "Contact Support",
    onClick: () => toast.info("Opening support chat..."),
  },
});`
        }
      ]
    },
    {
      category: 'Custom Styling',
      description: 'Toasts with custom appearance and behavior',
      toasts: [
        {
          name: 'Rich Content',
          description: 'Toast with custom JSX content',
          icon: Star,
          iconColor: 'text-primary',
          badgeVariant: 'default' as const,
          action: () => toast.custom((t) => (
            <div className="bg-card border border-border rounded-lg p-4 shadow-lg max-w-md">
              <div className="flex items-start space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold font-display">Stock Alert</h4>
                  <p className="text-sm text-muted-foreground font-body mb-3">
                    AAPL is up 5.2% today. Consider taking profits.
                  </p>
                  <div className="flex space-x-2">
                    <Button size="sm" onClick={() => toast.dismiss(t)}>
                      Trade Now
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => toast.dismiss(t)}>
                      Dismiss
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )),
          code: `toast.custom((t) => (
  <div className="bg-card border border-border rounded-lg p-4 shadow-lg max-w-md">
    <div className="flex items-start space-x-3">
      <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
        <TrendingUp className="h-5 w-5 text-primary" />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold">Stock Alert</h4>
        <p className="text-sm text-muted-foreground mb-3">
          AAPL is up 5.2% today. Consider taking profits.
        </p>
        <div className="flex space-x-2">
          <Button size="sm" onClick={() => toast.dismiss(t)}>
            Trade Now
          </Button>
          <Button size="sm" variant="outline" onClick={() => toast.dismiss(t)}>
            Dismiss
          </Button>
        </div>
      </div>
    </div>
  </div>
));`
        },
        {
          name: 'Persistent Toast',
          description: 'Toast that stays until dismissed',
          icon: Clock,
          iconColor: 'text-warning',
          badgeVariant: 'warning' as const,
          action: () => toast("Important Notice", {
            description: "Your account requires verification to continue trading.",
            duration: Infinity,
            style: {
              background: 'hsl(var(--warning) / 0.1)',
              borderColor: 'hsl(var(--warning) / 0.2)',
              color: 'hsl(45, 93%, 25%)', // Dark orange for readability
            },
            icon: <AlertTriangle className="h-4 w-4 text-warning" />,
            action: {
              label: "Verify Now",
              onClick: () => toast.success("Redirecting to verification...", {
                style: {
                  background: 'hsl(var(--success) / 0.1)',
                  borderColor: 'hsl(var(--success) / 0.2)',
                  color: 'hsl(142, 76%, 25%)', // Dark green for readability
                },
                icon: <CheckCircle className="h-4 w-4 text-success" />,
              }),
            },
          }),
          code: `toast("Important Notice", {
  description: "Your account requires verification to continue trading.",
  duration: Infinity,
  style: {
    background: 'hsl(var(--warning) / 0.1)',
    borderColor: 'hsl(var(--warning) / 0.2)',
    color: 'hsl(45, 93%, 25%)', // Dark orange for readability
  },
  icon: <AlertTriangle className="h-4 w-4 text-warning" />,
  action: {
    label: "Verify Now",
    onClick: () => toast.success("Redirecting to verification..."),
  },
});`
        },
        {
          name: 'Position Toast',
          description: 'Toast with custom position',
          icon: MapPin,
          iconColor: 'text-blue-600',
          badgeVariant: 'outline' as const,
          action: () => toast.success("Order confirmed", {
            description: "Your limit order has been placed.",
            position: "bottom-right",
            style: {
              background: 'hsl(var(--success) / 0.1)',
              borderColor: 'hsl(var(--success) / 0.2)',
              color: 'hsl(142, 76%, 25%)', // Dark green for readability
            },
            icon: <CheckCircle className="h-4 w-4 text-success" />,
          }),
          code: `toast.success("Order confirmed", {
  description: "Your limit order has been placed.",
  position: "bottom-right",
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: 'hsl(142, 76%, 25%)', // Dark green for readability
  },
  icon: <CheckCircle className="h-4 w-4 text-success" />,
});`
        }
      ]
    }
  ];

  const ToastExample = ({ toast: toastItem, category }: { toast: any, category: string }) => {
    const IconComponent = toastItem.icon;
    
    return (
      <Card className="group hover:shadow-md transition-all duration-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className={`flex items-center justify-center w-10 h-10 bg-muted rounded-lg`}>
                <IconComponent className={`h-5 w-5 ${toastItem.iconColor}`} />
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold font-display">{toastItem.name}</h4>
                  <Badge variant={toastItem.badgeVariant} className="text-xs">
                    {toastItem.badgeVariant === 'success' ? 'Success' :
                     toastItem.badgeVariant === 'destructive' ? 'Error' :
                     toastItem.badgeVariant === 'warning' ? 'Warning' :
                     toastItem.badgeVariant === 'outline' ? 'Info' : 'Default'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground font-body">{toastItem.description}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(toastItem.code, `${category}-${toastItem.name}`)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {copiedCode === `${category}-${toastItem.name}` ? (
                <CheckCircle className="h-4 w-4 text-success" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
          
          <Button 
            onClick={toastItem.action}
            size="sm"
            className="w-full mb-3"
          >
            <Bell className="h-4 w-4 mr-2" />
            Show Toast
          </Button>
          
          <div className="p-3 bg-muted/30 rounded-lg">
            <code className="text-xs font-mono text-muted-foreground break-all">
              {toastItem.code.split('\n')[0]}...
            </code>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Bell className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Toasts</h1>
            <p className="text-muted-foreground font-body">Temporary notification messages with contextual styling</p>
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
                  Confirm successful actions with green styling and dark text
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-destructive/10 rounded-lg mx-auto mb-3">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-semibold font-display mb-2">Error</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Alert users to errors with red styling and dark text
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-warning/10 rounded-lg mx-auto mb-3">
                  <AlertTriangle className="h-6 w-6 text-warning" />
                </div>
                <h3 className="font-semibold font-display mb-2">Warning</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Caution users with orange styling and dark text
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3">
                  <Info className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold font-display mb-2">Info</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Provide information with blue styling and dark text
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Toast Examples by Category */}
      {toastExamples.map((category) => (
        <section key={category.category}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Bell className="h-5 w-5 mr-2 text-primary" />
                {category.category}
              </CardTitle>
              <CardDescription className="font-body">
                {category.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.toasts.map((toastItem) => (
                  <ToastExample 
                    key={toastItem.name} 
                    toast={toastItem} 
                    category={category.category}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      ))}

      {/* Quick Actions */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Zap className="h-5 w-5 mr-2 text-primary" />
              Quick Actions
            </CardTitle>
            <CardDescription className="font-body">
              Common toast patterns for quick testing with improved text readability
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              <Button 
                onClick={() => toast.success("Success!", {
                  style: {
                    background: 'hsl(var(--success) / 0.1)',
                    borderColor: 'hsl(var(--success) / 0.2)',
                    color: 'hsl(142, 76%, 25%)', // Dark green for readability
                  },
                  icon: <CheckCircle className="h-4 w-4 text-success" />,
                })}
                variant="outline"
                size="sm"
                className="flex-col h-auto py-3"
              >
                <CheckCircle className="h-4 w-4 mb-1 text-success" />
                <span className="text-xs">Success</span>
              </Button>
              
              <Button 
                onClick={() => toast.error("Error occurred", {
                  style: {
                    background: 'hsl(var(--destructive) / 0.1)',
                    borderColor: 'hsl(var(--destructive) / 0.2)',
                    color: 'hsl(0, 84%, 35%)', // Dark red for readability
                  },
                  icon: <AlertCircle className="h-4 w-4 text-destructive" />,
                })}
                variant="outline"
                size="sm"
                className="flex-col h-auto py-3"
              >
                <AlertCircle className="h-4 w-4 mb-1 text-destructive" />
                <span className="text-xs">Error</span>
              </Button>
              
              <Button 
                onClick={() => toast.warning("Warning message", {
                  style: {
                    background: 'hsl(var(--warning) / 0.1)',
                    borderColor: 'hsl(var(--warning) / 0.2)',
                    color: 'hsl(45, 93%, 25%)', // Dark orange for readability
                  },
                  icon: <AlertTriangle className="h-4 w-4 text-warning" />,
                })}
                variant="outline"
                size="sm"
                className="flex-col h-auto py-3"
              >
                <AlertTriangle className="h-4 w-4 mb-1 text-warning" />
                <span className="text-xs">Warning</span>
              </Button>
              
              <Button 
                onClick={() => toast.info("Information", {
                  style: {
                    background: 'hsl(200, 95%, 95%)',
                    borderColor: 'hsl(200, 95%, 80%)',
                    color: 'hsl(200, 95%, 20%)', // Dark blue for readability
                  },
                  icon: <Info className="h-4 w-4 text-blue-600" />,
                })}
                variant="outline"
                size="sm"
                className="flex-col h-auto py-3"
              >
                <Info className="h-4 w-4 mb-1 text-blue-600" />
                <span className="text-xs">Info</span>
              </Button>
              
              <Button 
                onClick={() => toast.loading("Loading...", {
                  style: {
                    background: 'hsl(var(--primary) / 0.1)',
                    borderColor: 'hsl(var(--primary) / 0.2)',
                    color: 'hsl(207, 84%, 25%)', // Dark blue for readability
                  },
                  icon: <RefreshCw className="h-4 w-4 text-primary animate-spin" />,
                })}
                variant="outline"
                size="sm"
                className="flex-col h-auto py-3"
              >
                <RefreshCw className="h-4 w-4 mb-1 text-primary" />
                <span className="text-xs">Loading</span>
              </Button>
              
              <Button 
                onClick={() => toast.dismiss()}
                variant="outline"
                size="sm"
                className="flex-col h-auto py-3"
              >
                <X className="h-4 w-4 mb-1 text-muted-foreground" />
                <span className="text-xs">Dismiss All</span>
              </Button>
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
              Code examples and setup instructions for accessible toast styling
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Basic Setup */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Basic Setup</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Install Sonner
npm install sonner

// Import in your component
import { toast } from 'sonner';

// Add Toaster to your app root
import { Toaster } from 'sonner';

function App() {
  return (
    <div>
      {/* Your app content */}
      <Toaster position="top-right" />
    </div>
  );
}`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic Sonner setup with Toaster component</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Install Sonner
npm install sonner

// Import in your component
import { toast } from 'sonner';

// Add Toaster to your app root
import { Toaster } from 'sonner';

function App() {
  return (
    <div>
      {/* Your app content */}
      <Toaster position="top-right" />
    </div>
  );
}`, 'basic-setup')}
                    >
                      {copiedCode === 'basic-setup' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Accessible Color System */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Accessible Color System</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Success Toast (Readable)</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`toast.success("Order completed!", {
  description: "Your trade was successful",
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: 'hsl(142, 76%, 25%)', // Dark green for readability
  },
  icon: <CheckCircle className="h-4 w-4 text-success" />,
});`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Dark green text on light green background for optimal contrast</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Error Toast (Readable)</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`toast.error("Transaction failed", {
  description: "Please try again",
  style: {
    background: 'hsl(var(--destructive) / 0.1)',
    borderColor: 'hsl(var(--destructive) / 0.2)',
    color: 'hsl(0, 84%, 35%)', // Dark red for readability
  },
  icon: <AlertCircle className="h-4 w-4 text-destructive" />,
});`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Dark red text on light red background for optimal contrast</p>
                  </div>
                </div>
              </div>

              {/* Color Values Reference */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Accessible Color Values</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Accessible text colors for contextual backgrounds
const accessibleColors = {
  success: 'hsl(142, 76%, 25%)',    // Dark green on light green bg
  error: 'hsl(0, 84%, 35%)',        // Dark red on light red bg  
  warning: 'hsl(45, 93%, 25%)',     // Dark orange on light orange bg
  info: 'hsl(200, 95%, 20%)',       // Dark blue on light blue bg
  primary: 'hsl(207, 84%, 25%)',    // Dark blue on light primary bg
};

// Usage in toast styling
toast.success("Message", {
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: accessibleColors.success,
  },
});`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Color values optimized for accessibility and readability</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Accessible text colors for contextual backgrounds
const accessibleColors = {
  success: 'hsl(142, 76%, 25%)',    // Dark green on light green bg
  error: 'hsl(0, 84%, 35%)',        // Dark red on light red bg  
  warning: 'hsl(45, 93%, 25%)',     // Dark orange on light orange bg
  info: 'hsl(200, 95%, 20%)',       // Dark blue on light blue bg
  primary: 'hsl(207, 84%, 25%)',    // Dark blue on light primary bg
};

// Usage in toast styling
toast.success("Message", {
  style: {
    background: 'hsl(var(--success) / 0.1)',
    borderColor: 'hsl(var(--success) / 0.2)',
    color: accessibleColors.success,
  },
});`, 'accessible-colors')}
                    >
                      {copiedCode === 'accessible-colors' ? (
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
              Guidelines for accessible and effective toast notification design
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Accessibility Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use dark text colors on light backgrounds for optimal contrast</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Ensure minimum 4.5:1 contrast ratio for normal text</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include contextual icons alongside color coding</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use badges to reinforce message type for screen readers</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Test with screen readers and keyboard navigation</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Visual Design</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use subtle background colors (10% opacity) with stronger borders</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Maintain consistent spacing and typography</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Keep messages concise and actionable</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use appropriate timing (3-5 seconds for most toasts)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Position toasts where they won't interfere with content</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Improved Color Coding System</h4>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <Badge variant="success" className="text-xs">Success</Badge>
                  </div>
                  <div className="mb-3">
                    <div className="text-xs font-mono bg-success/10 p-2 rounded border border-success/20" style={{ color: 'hsl(142, 76%, 25%)' }}>
                      Dark green text on light background
                    </div>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Order confirmations</li>
                    <li>• Successful trades</li>
                    <li>• Portfolio milestones</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    <Badge variant="destructive" className="text-xs">Error</Badge>
                  </div>
                  <div className="mb-3">
                    <div className="text-xs font-mono bg-destructive/10 p-2 rounded border border-destructive/20" style={{ color: 'hsl(0, 84%, 35%)' }}>
                      Dark red text on light background
                    </div>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Failed transactions</li>
                    <li>• System errors</li>
                    <li>• Risk limit breaches</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    <Badge variant="warning" className="text-xs">Warning</Badge>
                  </div>
                  <div className="mb-3">
                    <div className="text-xs font-mono bg-warning/10 p-2 rounded border border-warning/20" style={{ color: 'hsl(45, 93%, 25%)' }}>
                      Dark orange text on light background
                    </div>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Market volatility</li>
                    <li>• Account limits</li>
                    <li>• Pending actions</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Info className="h-5 w-5 text-blue-600" />
                    <Badge variant="outline" className="text-xs">Info</Badge>
                  </div>
                  <div className="mb-3">
                    <div className="text-xs font-mono bg-blue-100 p-2 rounded border border-blue-200" style={{ color: 'hsl(200, 95%, 20%)' }}>
                      Dark blue text on light background
                    </div>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Market updates</li>
                    <li>• Price alerts</li>
                    <li>• System notifications</li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold font-display text-blue-900">Accessibility Improvements</h4>
              </div>
              <ul className="text-sm text-blue-800 font-body space-y-2">
                <li>• **Text Contrast**: All toast text now uses dark colors (25-35% lightness) on light backgrounds for optimal readability</li>
                <li>• **Color Independence**: Icons and badges provide meaning beyond color alone</li>
                <li>• **Screen Reader Support**: Semantic HTML and ARIA labels ensure proper announcement</li>
                <li>• **Keyboard Navigation**: All interactive elements are keyboard accessible</li>
                <li>• **Motion Sensitivity**: Animations are subtle and can be disabled via user preferences</li>
                <li>• **High Contrast Mode**: Colors maintain distinction in high contrast environments</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}