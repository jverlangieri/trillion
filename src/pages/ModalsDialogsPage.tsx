import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import { 
  Square,
  X,
  AlertTriangle,
  CheckCircle,
  Info,
  HelpCircle,
  Copy,
  CheckCircle2,
  Eye,
  Settings,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Globe,
  Lock,
  Shield,
  Key,
  CreditCard,
  DollarSign,
  BarChart3,
  TrendingUp,
  TrendingDown,
  FileText,
  Download,
  Upload,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  Search,
  Filter,
  Bell,
  Star,
  Heart,
  Bookmark,
  ExternalLink,
  ArrowRight,
  ChevronRight,
  MoreHorizontal,
  Zap,
  Target,
  Activity,
  Clock,
  AlertCircle,
  Lightbulb
} from 'lucide-react';
import { useState } from 'react';

export function ModalsDialogsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isBasicOpen, setIsBasicOpen] = useState(false);
  const [isScrollableOpen, setIsScrollableOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Sample data for scrollable content
  const stockData = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 150.25, change: 2.34, changePercent: 1.58 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 2845.67, change: -15.23, changePercent: -0.53 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 342.89, change: 5.67, changePercent: 1.68 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.67, change: -12.45, changePercent: -4.82 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 3234.56, change: 45.23, changePercent: 1.42 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 456.78, change: 23.45, changePercent: 5.41 },
    { symbol: 'META', name: 'Meta Platforms Inc.', price: 298.45, change: -8.76, changePercent: -2.85 },
    { symbol: 'NFLX', name: 'Netflix Inc.', price: 387.92, change: 12.34, changePercent: 3.28 },
    { symbol: 'AMD', name: 'Advanced Micro Devices', price: 98.76, change: -3.21, changePercent: -3.15 },
    { symbol: 'INTC', name: 'Intel Corporation', price: 45.67, change: 1.23, changePercent: 2.77 }
  ];

  const modalExamples = [
    {
      category: 'Basic Modals',
      description: 'Standard modal dialogs with different closing methods',
      examples: [
        {
          name: 'Basic Modal',
          description: 'Simple modal with header, content, and footer',
          trigger: 'Open Basic Modal',
          content: 'basic'
        },
        {
          name: 'Modal with Close Icon',
          description: 'Modal that can be closed via X icon in header',
          trigger: 'Modal with X Close',
          content: 'close-icon'
        },
        {
          name: 'Modal without Footer',
          description: 'Clean modal without footer buttons',
          trigger: 'No Footer Modal',
          content: 'no-footer'
        },
        {
          name: 'Confirmation Modal',
          description: 'Modal for confirming destructive actions',
          trigger: 'Confirmation Modal',
          content: 'confirmation'
        }
      ]
    },
    {
      category: 'Content Modals',
      description: 'Modals with different content types and layouts',
      examples: [
        {
          name: 'Scrollable Content',
          description: 'Modal with scrollable content area',
          trigger: 'Scrollable Modal',
          content: 'scrollable'
        },
        {
          name: 'Form Modal',
          description: 'Modal containing form elements',
          trigger: 'Form Modal',
          content: 'form'
        },
        {
          name: 'Data Table Modal',
          description: 'Modal displaying tabular data',
          trigger: 'Table Modal',
          content: 'table'
        },
        {
          name: 'Settings Modal',
          description: 'Modal for application settings',
          trigger: 'Settings Modal',
          content: 'settings'
        }
      ]
    },
    {
      category: 'Trading Context',
      description: 'Financial and trading-specific modal examples',
      examples: [
        {
          name: 'Order Confirmation',
          description: 'Confirm trading order details',
          trigger: 'Order Confirmation',
          content: 'order-confirmation'
        },
        {
          name: 'Portfolio Analysis',
          description: 'Detailed portfolio breakdown',
          trigger: 'Portfolio Analysis',
          content: 'portfolio-analysis'
        },
        {
          name: 'Risk Warning',
          description: 'Important risk disclosure modal',
          trigger: 'Risk Warning',
          content: 'risk-warning'
        },
        {
          name: 'Account Verification',
          description: 'Account verification process',
          trigger: 'Account Verification',
          content: 'account-verification'
        }
      ]
    },
    {
      category: 'Alert Dialogs',
      description: 'System alerts and confirmation dialogs',
      examples: [
        {
          name: 'Delete Confirmation',
          description: 'Confirm destructive action',
          trigger: 'Delete Item',
          content: 'delete-confirmation'
        },
        {
          name: 'Success Alert',
          description: 'Success confirmation dialog',
          trigger: 'Success Alert',
          content: 'success-alert'
        },
        {
          name: 'Error Alert',
          description: 'Error notification dialog',
          trigger: 'Error Alert',
          content: 'error-alert'
        },
        {
          name: 'Warning Alert',
          description: 'Warning notification dialog',
          trigger: 'Warning Alert',
          content: 'warning-alert'
        }
      ]
    }
  ];

  const ModalExample = ({ example, category }: { example: any, category: string }) => {
    const renderModalContent = () => {
      switch (example.content) {
        case 'basic':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Basic Modal</DialogTitle>
                  <DialogDescription className="font-body">
                    This is a basic modal dialog with header, content, and footer sections.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground font-body">
                    Modal content goes here. This can include text, forms, images, or any other content you need to display.
                  </p>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Confirm</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'close-icon':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Modal with Close Icon</DialogTitle>
                  <DialogDescription className="font-body">
                    This modal can be closed using the X icon in the top-right corner.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground font-body">
                    The close icon is automatically provided by the DialogContent component. 
                    Users can click it or press Escape to close the modal.
                  </p>
                </div>
                <DialogFooter>
                  <Button>Got it</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'no-footer':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Clean Modal</DialogTitle>
                  <DialogDescription className="font-body">
                    This modal doesn't have a footer section for a cleaner look.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground font-body mb-4">
                    Sometimes you don't need action buttons in the footer. This creates a cleaner, 
                    more focused modal that users can close using the X icon or Escape key.
                  </p>
                  <div className="flex items-center space-x-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <Info className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-blue-800 font-body">This is an informational message.</span>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          );

        case 'confirmation':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Confirmation Required</DialogTitle>
                  <DialogDescription className="font-body">
                    Please confirm your action before proceeding.
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground font-body">
                    This is a confirmation modal that requires user acknowledgment before proceeding with an action.
                  </p>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Confirm</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'scrollable':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-2xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle className="font-display">Stock Watchlist</DialogTitle>
                  <DialogDescription className="font-body">
                    Scrollable content area for large datasets
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-96 pr-4">
                  <div className="space-y-3">
                    {stockData.map((stock) => (
                      <div key={stock.symbol} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <h4 className="font-semibold font-display">{stock.symbol}</h4>
                          <p className="text-sm text-muted-foreground font-body">{stock.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold font-mono">${stock.price.toFixed(2)}</p>
                          <p className={`text-sm ${stock.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <DialogFooter>
                  <Button variant="outline">Export</Button>
                  <Button>Add to Portfolio</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'form':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Add New Position</DialogTitle>
                  <DialogDescription className="font-body">
                    Enter the details for your new trading position.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="symbol" className="font-body">Stock Symbol</Label>
                    <Input id="symbol" placeholder="e.g., AAPL" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity" className="font-body">Quantity</Label>
                    <Input id="quantity" type="number" placeholder="Number of shares" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="order-type" className="font-body">Order Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select order type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="market">Market Order</SelectItem>
                        <SelectItem value="limit">Limit Order</SelectItem>
                        <SelectItem value="stop">Stop Order</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="font-body">Notes (Optional)</Label>
                    <Textarea id="notes" placeholder="Add any notes about this position..." />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Place Order</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'table':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-4xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle className="font-display">Data Table</DialogTitle>
                  <DialogDescription className="font-body">
                    Modal displaying tabular data with sorting and filtering
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-96 pr-4">
                  <div className="space-y-3">
                    <div className="border border-border rounded-lg overflow-hidden">
                      <div className="bg-muted p-3 border-b border-border">
                        <div className="grid grid-cols-4 gap-4 text-sm font-medium font-display">
                          <span>Symbol</span>
                          <span>Price</span>
                          <span>Change</span>
                          <span>Volume</span>
                        </div>
                      </div>
                      <div className="divide-y divide-border">
                        {stockData.map((stock) => (
                          <div key={stock.symbol} className="p-3">
                            <div className="grid grid-cols-4 gap-4 text-sm">
                              <span className="font-medium font-display">{stock.symbol}</span>
                              <span className="font-mono">${stock.price.toFixed(2)}</span>
                              <span className={stock.change >= 0 ? 'text-success' : 'text-destructive'}>
                                {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                              </span>
                              <span className="font-body">1.2M</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </ScrollArea>
                <DialogFooter>
                  <Button variant="outline">Export</Button>
                  <Button>Add Selected</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'settings':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-display">Application Settings</DialogTitle>
                  <DialogDescription className="font-body">
                    Configure your application preferences and settings
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="space-y-3">
                    <h4 className="font-medium font-display">Notifications</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="email-notifications" className="font-body">Email Notifications</Label>
                        <Checkbox id="email-notifications" />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="push-notifications" className="font-body">Push Notifications</Label>
                        <Checkbox id="push-notifications" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-medium font-display">Trading Preferences</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="confirm-orders" className="font-body">Confirm Orders</Label>
                        <Checkbox id="confirm-orders" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="real-time-data" className="font-body">Real-time Data</Label>
                        <Checkbox id="real-time-data" defaultChecked />
                      </div>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Save Settings</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'order-confirmation':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Confirm Order</DialogTitle>
                  <DialogDescription className="font-body">
                    Please review your order details before confirming.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="p-4 bg-muted/30 rounded-lg border border-border">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground font-body">Symbol:</span>
                        <span className="font-semibold ml-2 font-display">AAPL</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground font-body">Action:</span>
                        <span className="font-semibold ml-2 text-success font-display">BUY</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground font-body">Quantity:</span>
                        <span className="font-semibold ml-2 font-display">100 shares</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground font-body">Order Type:</span>
                        <span className="font-semibold ml-2 font-display">Market</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground font-body">Est. Price:</span>
                        <span className="font-semibold ml-2 font-mono">$150.25</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground font-body">Est. Total:</span>
                        <span className="font-semibold ml-2 font-mono">$15,025.00</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <span className="text-sm text-warning-foreground font-body">
                      Market orders execute immediately at current market price.
                    </span>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button className="btn-primary">Confirm Order</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'portfolio-analysis':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-4xl max-h-[90vh]">
                <DialogHeader>
                  <DialogTitle className="font-display">Portfolio Analysis</DialogTitle>
                  <DialogDescription className="font-body">
                    Detailed breakdown of your investment portfolio performance
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground font-body">Portfolio analysis content would appear here</p>
                </div>
                <DialogFooter>
                  <Button variant="outline">Export</Button>
                  <Button>Share Analysis</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'risk-warning':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">Risk Warning</DialogTitle>
                  <DialogDescription className="font-body">
                    Important risk disclosure information
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <div className="flex items-center space-x-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-warning" />
                    <span className="text-sm text-warning-foreground font-body">
                      Trading involves significant risk of loss. Please read all risk disclosures carefully.
                    </span>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>I Understand</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'account-verification':
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle className="font-display">Account Verification</DialogTitle>
                  <DialogDescription className="font-body">
                    Complete your account verification to unlock full trading features
                  </DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground font-body">Account verification steps would appear here</p>
                </div>
                <DialogFooter>
                  <Button variant="outline">Skip for Now</Button>
                  <Button>Continue Verification</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );

        case 'delete-confirmation':
          return (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">{example.trigger}</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="font-display">Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription className="font-body">
                    This action cannot be undone. This will permanently delete your position 
                    and remove all associated data from our servers.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          );

        case 'success-alert':
          return (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-success/10 rounded-lg">
                      <CheckCircle className="h-6 w-6 text-success" />
                    </div>
                    <AlertDialogTitle className="font-display">Order Executed Successfully</AlertDialogTitle>
                  </div>
                  <AlertDialogDescription className="font-body">
                    Your buy order for 100 shares of AAPL has been executed at $150.25 per share.
                    Total cost: $15,025.00
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction>View Portfolio</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          );

        case 'error-alert':
          return (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-destructive/10 rounded-lg">
                      <AlertCircle className="h-6 w-6 text-destructive" />
                    </div>
                    <AlertDialogTitle className="font-display">Order Failed</AlertDialogTitle>
                  </div>
                  <AlertDialogDescription className="font-body">
                    Your order could not be processed due to insufficient funds. Please check your account balance and try again.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction>Try Again</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          );

        case 'warning-alert':
          return (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex items-center justify-center w-10 h-10 bg-warning/10 rounded-lg">
                      <AlertTriangle className="h-6 w-6 text-warning" />
                    </div>
                    <AlertDialogTitle className="font-display">High Risk Trade</AlertDialogTitle>
                  </div>
                  <AlertDialogDescription className="font-body">
                    This trade involves high risk due to market volatility. Please ensure you understand the risks before proceeding.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Proceed Anyway</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          );

        default:
          return (
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">{example.trigger}</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-display">{example.name}</DialogTitle>
                  <DialogDescription className="font-body">{example.description}</DialogDescription>
                </DialogHeader>
                <div className="py-4">
                  <p className="text-sm text-muted-foreground font-body">Modal content for {example.name}</p>
                </div>
                <DialogFooter>
                  <Button variant="outline">Cancel</Button>
                  <Button>Confirm</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          );
      }
    };

    return (
      <Card className="group hover:shadow-md transition-all duration-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="font-semibold font-display">{example.name}</h4>
              <p className="text-sm text-muted-foreground font-body">{example.description}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(`// ${example.name} implementation`, `${category}-${example.name}`)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              {copiedCode === `${category}-${example.name}` ? (
                <CheckCircle className="h-4 w-4 text-success" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
          
          <div className="flex justify-center">
            {renderModalContent()}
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
          <Square className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Modals & Dialogs</h1>
            <p className="text-muted-foreground font-body">Modal dialogs, alerts, and overlay components for user interactions</p>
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
                  <Square className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Basic Modals</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Standard modal dialogs with headers, content, and footers
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Content Modals</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Modals with forms, tables, and scrollable content
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <AlertTriangle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Alert Dialogs</h3>
                <p className="text-sm text-muted-foreground font-body">
                  System alerts and confirmation dialogs
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Trading Context</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Financial and trading-specific modal examples
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Modal Examples by Category */}
      {modalExamples.map((category) => (
        <section key={category.category}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Square className="h-5 w-5 mr-2 text-primary" />
                {category.category}
              </CardTitle>
              <CardDescription className="font-body">
                {category.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.examples.map((example) => (
                  <ModalExample 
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

      {/* Advanced Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Settings className="h-5 w-5 mr-2 text-primary" />
              Advanced Modal Examples
            </CardTitle>
            <CardDescription className="font-body">
              Complex modals with multiple sections and advanced functionality
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Portfolio Analysis Modal */}
              <div className="space-y-3">
                <h4 className="font-semibold font-display">Portfolio Analysis</h4>
                <p className="text-sm text-muted-foreground font-body">
                  Comprehensive portfolio breakdown with charts and metrics
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Portfolio Analysis
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-4xl max-h-[90vh]">
                    <DialogHeader>
                      <DialogTitle className="font-display">Portfolio Analysis</DialogTitle>
                      <DialogDescription className="font-body">
                        Detailed breakdown of your investment portfolio performance
                      </DialogDescription>
                    </DialogHeader>
                    <ScrollArea className="max-h-[60vh] pr-4">
                      <div className="space-y-6">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <TrendingUp className="h-5 w-5 text-success" />
                              <h5 className="font-medium font-display">Total Value</h5>
                            </div>
                            <p className="text-2xl font-bold font-display">$125,430.50</p>
                            <p className="text-sm text-success font-body">+12.5% this year</p>
                          </div>
                          <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <DollarSign className="h-5 w-5 text-primary" />
                              <h5 className="font-medium font-display">Today's P&L</h5>
                            </div>
                            <p className="text-2xl font-bold font-display">+$2,345.67</p>
                            <p className="text-sm text-primary font-body">+1.9% today</p>
                          </div>
                          <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <Target className="h-5 w-5 text-warning" />
                              <h5 className="font-medium font-display">Risk Score</h5>
                            </div>
                            <p className="text-2xl font-bold font-display">7.2/10</p>
                            <p className="text-sm text-warning font-body">Moderate Risk</p>
                          </div>
                        </div>

                        {/* Holdings Table */}
                        <div>
                          <h5 className="font-semibold mb-3 font-display">Top Holdings</h5>
                          <div className="border border-border rounded-lg overflow-hidden">
                            <div className="bg-muted p-3 border-b border-border">
                              <div className="grid grid-cols-4 gap-4 text-sm font-medium font-display">
                                <span>Symbol</span>
                                <span>Shares</span>
                                <span>Value</span>
                                <span>% of Portfolio</span>
                              </div>
                            </div>
                            <div className="divide-y divide-border">
                              {stockData.slice(0, 5).map((stock) => (
                                <div key={stock.symbol} className="p-3">
                                  <div className="grid grid-cols-4 gap-4 text-sm">
                                    <div>
                                      <span className="font-medium font-display">{stock.symbol}</span>
                                      <p className="text-xs text-muted-foreground font-body">{stock.name}</p>
                                    </div>
                                    <span className="font-body">100</span>
                                    <span className="font-mono">${(stock.price * 100).toLocaleString()}</span>
                                    <span className="font-body">8.5%</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Performance Chart Placeholder */}
                        <div>
                          <h5 className="font-semibold mb-3 font-display">Performance Chart</h5>
                          <div className="h-64 bg-muted/30 rounded-lg border border-border flex items-center justify-center">
                            <div className="text-center">
                              <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                              <p className="text-muted-foreground font-body">Portfolio performance chart would appear here</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                    <DialogFooter>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export Report
                      </Button>
                      <Button>
                        <Share className="h-4 w-4 mr-2" />
                        Share Analysis
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Account Verification Modal */}
              <div className="space-y-3">
                <h4 className="font-semibold font-display">Account Verification</h4>
                <p className="text-sm text-muted-foreground font-body">
                  Multi-step verification process with progress tracking
                </p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <Shield className="h-4 w-4 mr-2" />
                      Start Verification
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                      <DialogTitle className="font-display">Account Verification</DialogTitle>
                      <DialogDescription className="font-body">
                        Complete your account verification to unlock full trading features
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-6 py-4">
                      {/* Progress Steps */}
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-success rounded-full">
                            <CheckCircle className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <h5 className="font-medium font-display">Personal Information</h5>
                            <p className="text-sm text-muted-foreground font-body">Completed</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-full">
                            <span className="text-white text-sm font-medium">2</span>
                          </div>
                          <div>
                            <h5 className="font-medium font-display">Identity Verification</h5>
                            <p className="text-sm text-muted-foreground font-body">In Progress</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-full">
                            <span className="text-muted-foreground text-sm font-medium">3</span>
                          </div>
                          <div>
                            <h5 className="font-medium font-display text-muted-foreground">Address Verification</h5>
                            <p className="text-sm text-muted-foreground font-body">Pending</p>
                          </div>
                        </div>
                      </div>

                      {/* Current Step Content */}
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center space-x-3 mb-3">
                          <Info className="h-5 w-5 text-blue-600" />
                          <h5 className="font-medium font-display text-blue-900">Identity Verification</h5>
                        </div>
                        <p className="text-sm text-blue-800 font-body mb-3">
                          Please upload a clear photo of your government-issued ID (passport, driver's license, or national ID card).
                        </p>
                        <div className="space-y-3">
                          <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 text-center">
                            <Upload className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                            <p className="text-sm text-blue-800 font-body">Click to upload or drag and drop</p>
                            <p className="text-xs text-blue-600 font-body">PNG, JPG up to 10MB</p>
                          </div>
                        </div>
                      </div>

                      {/* Requirements */}
                      <div className="space-y-2">
                        <h5 className="font-medium font-display">Requirements:</h5>
                        <ul className="text-sm text-muted-foreground font-body space-y-1">
                          <li className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span>Document must be in color</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span>All corners must be visible</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span>Text must be clearly readable</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <AlertCircle className="h-4 w-4 text-warning" />
                            <span>Document must not be expired</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline">Skip for Now</Button>
                      <Button>Continue Verification</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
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
              Code examples and best practices for modal implementation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Basic Modal */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Basic Modal Structure</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Dialog>
  <DialogTrigger asChild>
    <Button>Open Modal</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Modal Title</DialogTitle>
      <DialogDescription>
        Modal description text goes here.
      </DialogDescription>
    </DialogHeader>
    <div className="py-4">
      {/* Modal content */}
    </div>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic modal with header, content, and footer</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Dialog>
  <DialogTrigger asChild>
    <Button>Open Modal</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-md">
    <DialogHeader>
      <DialogTitle>Modal Title</DialogTitle>
      <DialogDescription>
        Modal description text goes here.
      </DialogDescription>
    </DialogHeader>
    <div className="py-4">
      {/* Modal content */}
    </div>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`, 'basic-modal-code')}
                    >
                      {copiedCode === 'basic-modal-code' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Scrollable Modal */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Scrollable Modal</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<DialogContent className="sm:max-w-2xl max-h-[80vh]">
  <DialogHeader>
    <DialogTitle>Scrollable Content</DialogTitle>
    <DialogDescription>
      Modal with scrollable content area
    </DialogDescription>
  </DialogHeader>
  <ScrollArea className="max-h-96 pr-4">
    <div className="space-y-3">
      {/* Scrollable content */}
    </div>
  </ScrollArea>
  <DialogFooter>
    <Button variant="outline">Cancel</Button>
    <Button>Confirm</Button>
  </DialogFooter>
</DialogContent>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Modal with ScrollArea for large content</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<DialogContent className="sm:max-w-2xl max-h-[80vh]">
  <DialogHeader>
    <DialogTitle>Scrollable Content</DialogTitle>
    <DialogDescription>
      Modal with scrollable content area
    </DialogDescription>
  </DialogHeader>
  <ScrollArea className="max-h-96 pr-4">
    <div className="space-y-3">
      {/* Scrollable content */}
    </div>
  </ScrollArea>
  <DialogFooter>
    <Button variant="outline">Cancel</Button>
    <Button>Confirm</Button>
  </DialogFooter>
</DialogContent>`, 'scrollable-modal-code')}
                    >
                      {copiedCode === 'scrollable-modal-code' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Alert Dialog */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Alert Dialog</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete Item</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete 
        your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction className="bg-destructive text-destructive-foreground">
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Alert dialog for confirmations and warnings</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete Item</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete 
        your data from our servers.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction className="bg-destructive text-destructive-foreground">
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`, 'alert-dialog-code')}
                    >
                      {copiedCode === 'alert-dialog-code' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Modal Sizes */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Modal Sizes</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Size Classes</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`// Small modal
<DialogContent className="sm:max-w-sm">

// Medium modal (default)
<DialogContent className="sm:max-w-md">

// Large modal
<DialogContent className="sm:max-w-lg">

// Extra large modal
<DialogContent className="sm:max-w-xl">

// 2X large modal
<DialogContent className="sm:max-w-2xl">

// Full width with max height
<DialogContent className="sm:max-w-4xl max-h-[90vh]">`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Different modal sizes for various content types</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Responsive Behavior</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`// Mobile-first responsive
<DialogContent className="w-full max-w-sm sm:max-w-md lg:max-w-lg">

// Height constraints
<DialogContent className="max-h-[80vh] sm:max-h-[90vh]">

// Scrollable content
<ScrollArea className="max-h-96 sm:max-h-[60vh]">

// Full screen on mobile
<DialogContent className="w-full h-full sm:w-auto sm:h-auto sm:max-w-md">`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Responsive modal sizing and behavior</p>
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
              Guidelines for effective modal design and user experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use modals sparingly - they interrupt user flow</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear titles and descriptions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include obvious close mechanisms (X button, Cancel)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use appropriate sizes for content</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Implement scrolling for long content</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Interaction Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Support keyboard navigation (Tab, Escape)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Focus management - return focus after closing</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use Alert Dialogs for destructive actions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Prevent accidental dismissal for important actions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide loading states for async operations</span>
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
                    <CheckCircle className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Order Confirmations</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show all order details clearly</li>
                    <li>• Include estimated costs and fees</li>
                    <li>• Provide risk warnings when appropriate</li>
                    <li>• Use Alert Dialogs for final confirmation</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Data Presentation</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use scrollable areas for large datasets</li>
                    <li>• Include export and sharing options</li>
                    <li>• Provide filtering and search capabilities</li>
                    <li>• Show real-time data updates</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Risk Disclosures</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Make risk warnings prominent</li>
                    <li>• Require explicit acknowledgment</li>
                    <li>• Use persistent modals for critical info</li>
                    <li>• Provide educational resources</li>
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
                <li>• Ensure modals are announced by screen readers</li>
                <li>• Implement proper focus trapping within modals</li>
                <li>• Use appropriate ARIA labels and roles</li>
                <li>• Provide keyboard shortcuts for common actions</li>
                <li>• Ensure sufficient color contrast for all text</li>
                <li>• Test with keyboard-only navigation</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}