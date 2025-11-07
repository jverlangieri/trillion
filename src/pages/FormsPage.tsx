import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { 
  FileText,
  Copy,
  CheckCircle,
  Eye,
  EyeOff,
  Search,
  Calendar as CalendarIcon,
  ChevronDown,
  ChevronRight,
  Check,
  ChevronsUpDown,
  AlertCircle,
  Info,
  DollarSign,
  Percent,
  Hash,
  Mail,
  Lock,
  User,
  Phone,
  CreditCard,
  Building,
  MapPin,
  Globe,
  TrendingUp,
  BarChart3,
  Settings,
  Bell,
  Shield,
  Zap,
  Target,
  Activity
} from 'lucide-react';
import { useState } from 'react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export function FormsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');
  const [checkboxValues, setCheckboxValues] = useState<string[]>([]);
  const [radioValue, setRadioValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [sliderValue, setSliderValue] = useState([50]);
  const [switchValue, setSwitchValue] = useState(false);
  const [isCollapsibleOpen, setIsCollapsibleOpen] = useState(false);
  const [date, setDate] = useState<Date>();
  const [comboboxOpen, setComboboxOpen] = useState(false);
  const [comboboxValue, setComboboxValue] = useState('');
  const [otpValue, setOtpValue] = useState('');

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Sample data for combobox
  const stocks = [
    { value: 'aapl', label: 'Apple Inc. (AAPL)' },
    { value: 'googl', label: 'Alphabet Inc. (GOOGL)' },
    { value: 'msft', label: 'Microsoft Corp. (MSFT)' },
    { value: 'tsla', label: 'Tesla Inc. (TSLA)' },
    { value: 'amzn', label: 'Amazon.com Inc. (AMZN)' },
    { value: 'nvda', label: 'NVIDIA Corp. (NVDA)' },
  ];

  // Input variations with different states
  const inputVariations = [
    {
      category: 'Basic Inputs',
      description: 'Standard input types for different data',
      inputs: [
        { type: 'text', placeholder: 'Enter your name', label: 'Full Name', icon: User },
        { type: 'email', placeholder: 'Enter your email', label: 'Email Address', icon: Mail },
        { type: 'password', placeholder: 'Enter password', label: 'Password', icon: Lock },
        { type: 'tel', placeholder: '+1 (555) 123-4567', label: 'Phone Number', icon: Phone },
        { type: 'url', placeholder: 'https://example.com', label: 'Website', icon: Globe },
      ]
    },
    {
      category: 'Trading Inputs',
      description: 'Financial and trading-specific input fields',
      inputs: [
        { type: 'text', placeholder: 'AAPL', label: 'Stock Symbol', icon: BarChart3 },
        { type: 'number', placeholder: '100', label: 'Quantity', icon: Hash },
        { type: 'number', placeholder: '150.25', label: 'Price ($)', icon: DollarSign, step: '0.01' },
        { type: 'number', placeholder: '15.5', label: 'Percentage (%)', icon: Percent, step: '0.1' },
        { type: 'text', placeholder: '1234 5678 9012 3456', label: 'Card Number', icon: CreditCard },
      ]
    },
    {
      category: 'Validation States',
      description: 'Input fields showing different validation states',
      inputs: [
        { type: 'text', placeholder: 'Valid input', label: 'Success State', state: 'success', value: 'john@example.com' },
        { type: 'text', placeholder: 'Invalid input', label: 'Error State', state: 'error', value: 'invalid-email' },
        { type: 'text', placeholder: 'Warning input', label: 'Warning State', state: 'warning', value: 'john@gmail' },
        { type: 'text', placeholder: 'Disabled input', label: 'Disabled State', state: 'disabled', disabled: true },
      ]
    }
  ];

  const InputExample = ({ input, category }: { input: any, category: string }) => {
    const IconComponent = input.icon;
    const [localValue, setLocalValue] = useState(input.value || '');
    
    const getStateClasses = () => {
      switch (input.state) {
        case 'success':
          return 'border-success focus:ring-success';
        case 'error':
          return 'border-destructive focus:ring-destructive';
        case 'warning':
          return 'border-warning focus:ring-warning';
        default:
          return '';
      }
    };

    const getStateIcon = () => {
      switch (input.state) {
        case 'success':
          return <CheckCircle className="h-4 w-4 text-success" />;
        case 'error':
          return <AlertCircle className="h-4 w-4 text-destructive" />;
        case 'warning':
          return <AlertCircle className="h-4 w-4 text-warning" />;
        default:
          return null;
      }
    };

    const getHelperText = () => {
      switch (input.state) {
        case 'success':
          return 'This field is valid';
        case 'error':
          return 'Please enter a valid value';
        case 'warning':
          return 'This value may need verification';
        default:
          return null;
      }
    };

    return (
      <div className="space-y-2">
        <Label htmlFor={`${category}-${input.label}`} className="font-body">
          {input.label}
        </Label>
        <div className="relative">
          {IconComponent && (
            <IconComponent className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          )}
          <Input
            id={`${category}-${input.label}`}
            type={input.type}
            placeholder={input.placeholder}
            value={localValue}
            onChange={(e) => setLocalValue(e.target.value)}
            disabled={input.disabled}
            step={input.step}
            className={cn(
              IconComponent ? 'pl-10' : '',
              input.state ? 'pr-10' : '',
              getStateClasses()
            )}
          />
          {getStateIcon() && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {getStateIcon()}
            </div>
          )}
        </div>
        {getHelperText() && (
          <p className={cn(
            'text-xs font-body',
            input.state === 'success' && 'text-success',
            input.state === 'error' && 'text-destructive',
            input.state === 'warning' && 'text-warning'
          )}>
            {getHelperText()}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FileText className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Forms & Inputs</h1>
            <p className="text-muted-foreground font-body">Comprehensive form components for data collection and user interaction</p>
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
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Input Fields</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Text inputs, validation states, and specialized fields
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Selection</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Checkboxes, radio buttons, dropdowns, and selects
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Settings className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Controls</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Sliders, switches, and interactive form controls
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <CalendarIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Specialized</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Date pickers, OTP inputs, and advanced components
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Input Variations */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Input Variations
            </CardTitle>
            <CardDescription className="font-body">
              Different input types and validation states for various use cases
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {inputVariations.map((variation) => (
                <div key={variation.category}>
                  <h4 className="font-semibold mb-2 font-display">{variation.category}</h4>
                  <p className="text-sm text-muted-foreground mb-4 font-body">{variation.description}</p>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {variation.inputs.map((input) => (
                      <InputExample key={input.label} input={input} category={variation.category} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Separator className="my-8" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Password Input with Toggle</h4>
              <div className="max-w-md space-y-2">
                <Label htmlFor="password-toggle" className="font-body">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password-toggle"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="pl-10 pr-10"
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
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Input OTP */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Shield className="h-5 w-5 mr-2 text-primary" />
              OTP Input
            </CardTitle>
            <CardDescription className="font-body">
              One-time password input for two-factor authentication
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="max-w-md space-y-4">
                <div>
                  <Label className="font-body">Enter 6-digit verification code</Label>
                  <p className="text-sm text-muted-foreground font-body">
                    We've sent a verification code to your email address
                  </p>
                </div>
                <InputOTP
                  maxLength={6}
                  value={otpValue}
                  onChange={(value) => setOtpValue(value)}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                <div className="text-sm text-muted-foreground font-body">
                  {otpValue ? `Entered: ${otpValue}` : 'Please enter your verification code'}
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<InputOTP maxLength={6} value={otpValue} onChange={setOtpValue}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">6-digit OTP input component</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<InputOTP maxLength={6} value={otpValue} onChange={setOtpValue}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`, 'otp-code')}
                    >
                      {copiedCode === 'otp-code' ? (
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

      {/* Textarea */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Textarea
            </CardTitle>
            <CardDescription className="font-body">
              Multi-line text input for longer content and descriptions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="textarea-basic" className="font-body">Trading Notes</Label>
                  <Textarea
                    id="textarea-basic"
                    placeholder="Enter your trading strategy notes..."
                    value={textareaValue}
                    onChange={(e) => setTextareaValue(e.target.value)}
                    className="min-h-[120px]"
                  />
                  <p className="text-xs text-muted-foreground font-body">
                    {textareaValue.length}/500 characters
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="textarea-disabled" className="font-body">Read-only Analysis</Label>
                  <Textarea
                    id="textarea-disabled"
                    value="This stock shows strong fundamentals with consistent revenue growth over the past 5 quarters. The P/E ratio is within acceptable range for the sector."
                    disabled
                    className="min-h-[120px]"
                  />
                  <p className="text-xs text-muted-foreground font-body">
                    This field is read-only
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Textarea with Character Limit</h4>
                <div className="max-w-md space-y-2">
                  <Label htmlFor="textarea-limit" className="font-body">Order Comments (Max 200 chars)</Label>
                  <Textarea
                    id="textarea-limit"
                    placeholder="Add comments about this order..."
                    maxLength={200}
                    className="min-h-[100px]"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Checkboxes */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <CheckCircle className="h-5 w-5 mr-2 text-primary" />
              Checkboxes
            </CardTitle>
            <CardDescription className="font-body">
              Multiple selection options for various preferences and settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Trading Preferences</h4>
                  <div className="space-y-3">
                    {[
                      { id: 'email-alerts', label: 'Email price alerts', description: 'Receive email notifications for price changes' },
                      { id: 'sms-alerts', label: 'SMS notifications', description: 'Get text messages for important updates' },
                      { id: 'auto-invest', label: 'Auto-invest dividends', description: 'Automatically reinvest dividend payments' },
                      { id: 'margin-trading', label: 'Enable margin trading', description: 'Allow trading with borrowed funds' },
                    ].map((item) => (
                      <div key={item.id} className="flex items-start space-x-3">
                        <Checkbox
                          id={item.id}
                          checked={checkboxValues.includes(item.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setCheckboxValues([...checkboxValues, item.id]);
                            } else {
                              setCheckboxValues(checkboxValues.filter(v => v !== item.id));
                            }
                          }}
                          className="mt-1"
                        />
                        <div className="space-y-1">
                          <Label htmlFor={item.id} className="font-body cursor-pointer">
                            {item.label}
                          </Label>
                          <p className="text-sm text-muted-foreground font-body">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Checkbox States</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Checkbox id="checked" defaultChecked />
                      <Label htmlFor="checked" className="font-body">Checked state</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox id="unchecked" />
                      <Label htmlFor="unchecked" className="font-body">Unchecked state</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox id="disabled" disabled />
                      <Label htmlFor="disabled" className="font-body text-muted-foreground">Disabled state</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Checkbox id="disabled-checked" disabled defaultChecked />
                      <Label htmlFor="disabled-checked" className="font-body text-muted-foreground">Disabled checked</Label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Radio Groups */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Target className="h-5 w-5 mr-2 text-primary" />
              Radio Groups
            </CardTitle>
            <CardDescription className="font-body">
              Single selection from multiple options
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Order Type</h4>
                  <RadioGroup value={radioValue} onValueChange={setRadioValue}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="market" id="market" />
                      <Label htmlFor="market" className="font-body">Market Order</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="limit" id="limit" />
                      <Label htmlFor="limit" className="font-body">Limit Order</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="stop" id="stop" />
                      <Label htmlFor="stop" className="font-body">Stop Order</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="stop-limit" id="stop-limit" />
                      <Label htmlFor="stop-limit" className="font-body">Stop-Limit Order</Label>
                    </div>
                  </RadioGroup>
                  {radioValue && (
                    <p className="text-sm text-muted-foreground font-body">
                      Selected: {radioValue.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </p>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Account Type</h4>
                  <RadioGroup defaultValue="individual">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <RadioGroupItem value="individual" id="individual" className="mt-1" />
                        <div>
                          <Label htmlFor="individual" className="font-body cursor-pointer">Individual Account</Label>
                          <p className="text-sm text-muted-foreground font-body">Personal trading account</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <RadioGroupItem value="joint" id="joint" className="mt-1" />
                        <div>
                          <Label htmlFor="joint" className="font-body cursor-pointer">Joint Account</Label>
                          <p className="text-sm text-muted-foreground font-body">Shared account with another person</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <RadioGroupItem value="corporate" id="corporate" className="mt-1" />
                        <div>
                          <Label htmlFor="corporate" className="font-body cursor-pointer">Corporate Account</Label>
                          <p className="text-sm text-muted-foreground font-body">Business or institutional account</p>
                        </div>
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Select and Dropdown */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ChevronDown className="h-5 w-5 mr-2 text-primary" />
              Select & Dropdown Menu
            </CardTitle>
            <CardDescription className="font-body">
              Dropdown selections and menu components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Select Component</h4>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="font-body">Market Sector</Label>
                      <Select value={selectValue} onValueChange={setSelectValue}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a sector" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technology">Technology</SelectItem>
                          <SelectItem value="healthcare">Healthcare</SelectItem>
                          <SelectItem value="finance">Financial Services</SelectItem>
                          <SelectItem value="energy">Energy</SelectItem>
                          <SelectItem value="consumer">Consumer Goods</SelectItem>
                          <SelectItem value="industrial">Industrial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label className="font-body">Time Frame</Label>
                      <Select defaultValue="1d">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1m">1 Minute</SelectItem>
                          <SelectItem value="5m">5 Minutes</SelectItem>
                          <SelectItem value="15m">15 Minutes</SelectItem>
                          <SelectItem value="1h">1 Hour</SelectItem>
                          <SelectItem value="1d">1 Day</SelectItem>
                          <SelectItem value="1w">1 Week</SelectItem>
                          <SelectItem value="1M">1 Month</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Dropdown Menu</h4>
                  <div className="space-y-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-between">
                          Portfolio Actions
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56">
                        <DropdownMenuItem>
                          <BarChart3 className="h-4 w-4 mr-2" />
                          View Performance
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Rebalance Portfolio
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Settings className="h-4 w-4 mr-2" />
                          Portfolio Settings
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FileText className="h-4 w-4 mr-2" />
                          Generate Report
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-between">
                          Quick Trade
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56">
                        <DropdownMenuItem>
                          <DollarSign className="h-4 w-4 mr-2" />
                          Buy Order
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Sell Order
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Activity className="h-4 w-4 mr-2" />
                          Stop Loss
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Target className="h-4 w-4 mr-2" />
                          Take Profit
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Combobox */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Search className="h-5 w-5 mr-2 text-primary" />
              Combobox
            </CardTitle>
            <CardDescription className="font-body">
              Searchable dropdown with autocomplete functionality
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="max-w-md space-y-2">
                <Label className="font-body">Search Stocks</Label>
                <Popover open={comboboxOpen} onOpenChange={setComboboxOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={comboboxOpen}
                      className="w-full justify-between"
                    >
                      {comboboxValue
                        ? stocks.find((stock) => stock.value === comboboxValue)?.label
                        : "Search for a stock..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput placeholder="Search stocks..." />
                      <CommandList>
                        <CommandEmpty>No stock found.</CommandEmpty>
                        <CommandGroup>
                          {stocks.map((stock) => (
                            <CommandItem
                              key={stock.value}
                              value={stock.value}
                              onSelect={(currentValue) => {
                                setComboboxValue(currentValue === comboboxValue ? "" : currentValue);
                                setComboboxOpen(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  comboboxValue === stock.value ? "opacity-100" : "opacity-0"
                                )}
                              />
                              {stock.label}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger asChild>
    <Button variant="outline" role="combobox">
      {value ? stocks.find(stock => stock.value === value)?.label : "Select..."}
      <ChevronsUpDown className="ml-2 h-4 w-4" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-full p-0">
    <Command>
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup>
          {stocks.map((stock) => (
            <CommandItem key={stock.value} onSelect={setValue}>
              <Check className={cn("mr-2 h-4 w-4", value === stock.value ? "opacity-100" : "opacity-0")} />
              {stock.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Searchable combobox with Command component</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Popover open={open} onOpenChange={setOpen}>
  <PopoverTrigger asChild>
    <Button variant="outline" role="combobox">
      {value ? stocks.find(stock => stock.value === value)?.label : "Select..."}
      <ChevronsUpDown className="ml-2 h-4 w-4" />
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-full p-0">
    <Command>
      <CommandInput placeholder="Search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup>
          {stocks.map((stock) => (
            <CommandItem key={stock.value} onSelect={setValue}>
              <Check className={cn("mr-2 h-4 w-4", value === stock.value ? "opacity-100" : "opacity-0")} />
              {stock.label}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  </PopoverContent>
</Popover>`, 'combobox-code')}
                    >
                      {copiedCode === 'combobox-code' ? (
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

      {/* Date Picker */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <CalendarIcon className="h-5 w-5 mr-2 text-primary" />
              Date Picker
            </CardTitle>
            <CardDescription className="font-body">
              Calendar component for date selection
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="max-w-md space-y-2">
                <Label className="font-body">Select Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-body">Trade Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Today, {format(new Date(), "MMM dd, yyyy")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label className="font-body">Expiration Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal text-muted-foreground">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        Select expiration date
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        initialFocus
                        disabled={(date) => date < new Date()}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Slider */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Settings className="h-5 w-5 mr-2 text-primary" />
              Slider
            </CardTitle>
            <CardDescription className="font-body">
              Range input for selecting values within a range
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="font-body">Portfolio Allocation (%)</Label>
                    <Slider
                      value={sliderValue}
                      onValueChange={setSliderValue}
                      max={100}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground font-body">
                      <span>0%</span>
                      <span className="font-medium">{sliderValue[0]}%</span>
                      <span>100%</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="font-body">Risk Tolerance</Label>
                    <Slider
                      defaultValue={[25]}
                      max={100}
                      step={25}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground font-body">
                      <span>Conservative</span>
                      <span>Moderate</span>
                      <span>Aggressive</span>
                      <span>Very Aggressive</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="font-body">Price Range ($)</Label>
                    <Slider
                      defaultValue={[100, 500]}
                      max={1000}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground font-body">
                      <span>$0</span>
                      <span>$100 - $500</span>
                      <span>$1,000</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="font-body">Volume (Shares)</Label>
                    <Slider
                      defaultValue={[1000]}
                      max={10000}
                      step={100}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground font-body">
                      <span>0</span>
                      <span>1,000</span>
                      <span>10,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Switch */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Zap className="h-5 w-5 mr-2 text-primary" />
              Switch
            </CardTitle>
            <CardDescription className="font-body">
              Toggle switches for binary options and settings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Trading Settings</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="font-body">Real-time Data</Label>
                        <p className="text-sm text-muted-foreground font-body">
                          Enable live market data updates
                        </p>
                      </div>
                      <Switch
                        checked={switchValue}
                        onCheckedChange={setSwitchValue}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="font-body">Auto-execute Orders</Label>
                        <p className="text-sm text-muted-foreground font-body">
                          Automatically execute limit orders when conditions are met
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="font-body">Email Notifications</Label>
                        <p className="text-sm text-muted-foreground font-body">
                          Receive email alerts for portfolio changes
                        </p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Account Features</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="font-body">Two-Factor Authentication</Label>
                        <p className="text-sm text-muted-foreground font-body">
                          Add extra security to your account
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="font-body">Dark Mode</Label>
                        <p className="text-sm text-muted-foreground font-body">
                          Use dark theme for the interface
                        </p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="font-body">Advanced Charts</Label>
                        <p className="text-sm text-muted-foreground font-body">
                          Enable professional trading charts
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Collapsible */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ChevronRight className="h-5 w-5 mr-2 text-primary" />
              Collapsible
            </CardTitle>
            <CardDescription className="font-body">
              Expandable content sections for organizing information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-4">
                <Collapsible
                  open={isCollapsibleOpen}
                  onOpenChange={setIsCollapsibleOpen}
                  className="w-full space-y-2"
                >
                  <div className="flex items-center justify-between space-x-4 px-4">
                    <h4 className="text-sm font-semibold font-display">
                      Advanced Trading Options
                    </h4>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" className="w-9 p-0">
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            isCollapsibleOpen && "rotate-90"
                          )}
                        />
                        <span className="sr-only">Toggle</span>
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                  <div className="rounded-md border px-4 py-3 text-sm font-body">
                    Basic trading features are always available
                  </div>
                  <CollapsibleContent className="space-y-2">
                    <div className="rounded-md border px-4 py-3 text-sm font-body">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Margin Trading</span>
                        <Switch />
                      </div>
                      <p className="text-muted-foreground">Trade with borrowed funds to amplify positions</p>
                    </div>
                    <div className="rounded-md border px-4 py-3 text-sm font-body">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Options Trading</span>
                        <Switch />
                      </div>
                      <p className="text-muted-foreground">Buy and sell options contracts</p>
                    </div>
                    <div className="rounded-md border px-4 py-3 text-sm font-body">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Algorithmic Trading</span>
                        <Switch />
                      </div>
                      <p className="text-muted-foreground">Automated trading based on predefined strategies</p>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                <Collapsible className="w-full space-y-2">
                  <div className="flex items-center justify-between space-x-4 px-4">
                    <h4 className="text-sm font-semibold font-display">
                      Portfolio Analytics
                    </h4>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" className="w-9 p-0">
                        <ChevronRight className="h-4 w-4" />
                        <span className="sr-only">Toggle</span>
                      </Button>
                    </CollapsibleTrigger>
                  </div>
                  <div className="rounded-md border px-4 py-3 text-sm font-body">
                    View basic portfolio performance metrics
                  </div>
                  <CollapsibleContent className="space-y-2">
                    <div className="rounded-md border px-4 py-3 text-sm font-body">
                      <span className="font-medium">Risk Analysis</span>
                      <p className="text-muted-foreground mt-1">Detailed risk metrics and portfolio volatility analysis</p>
                    </div>
                    <div className="rounded-md border px-4 py-3 text-sm font-body">
                      <span className="font-medium">Performance Attribution</span>
                      <p className="text-muted-foreground mt-1">Understand which positions contribute to returns</p>
                    </div>
                    <div className="rounded-md border px-4 py-3 text-sm font-body">
                      <span className="font-medium">Benchmark Comparison</span>
                      <p className="text-muted-foreground mt-1">Compare your performance against market indices</p>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Trading Form Example */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <BarChart3 className="h-5 w-5 mr-2 text-primary" />
              Complete Trading Form Example
            </CardTitle>
            <CardDescription className="font-body">
              Real-world example combining multiple form components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="max-w-2xl mx-auto">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="trade-symbol" className="font-body">Stock Symbol</Label>
                    <div className="relative">
                      <BarChart3 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="trade-symbol"
                        placeholder="AAPL"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="font-body">Order Type</Label>
                    <Select defaultValue="market">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="market">Market Order</SelectItem>
                        <SelectItem value="limit">Limit Order</SelectItem>
                        <SelectItem value="stop">Stop Order</SelectItem>
                        <SelectItem value="stop-limit">Stop-Limit Order</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="quantity" className="font-body">Quantity</Label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="quantity"
                        type="number"
                        placeholder="100"
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="price" className="font-body">Price ($)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="price"
                        type="number"
                        placeholder="150.25"
                        step="0.01"
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="font-body">Time in Force</Label>
                  <RadioGroup defaultValue="day">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="day" id="day" />
                      <Label htmlFor="day" className="font-body">Day Order</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="gtc" id="gtc" />
                      <Label htmlFor="gtc" className="font-body">Good Till Canceled (GTC)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="ioc" id="ioc" />
                      <Label htmlFor="ioc" className="font-body">Immediate or Cancel (IOC)</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes" className="font-body">Order Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any notes about this trade..."
                    className="min-h-[80px]"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="confirm-order" />
                    <Label htmlFor="confirm-order" className="font-body">
                      I confirm this order and understand the risks involved
                    </Label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="font-body">Enable Stop Loss</Label>
                      <p className="text-sm text-muted-foreground font-body">
                        Automatically sell if price drops below threshold
                      </p>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div className="flex space-x-4 pt-4">
                  <Button type="submit" className="flex-1 btn-primary">
                    Place Buy Order
                  </Button>
                  <Button type="button" variant="outline" className="flex-1">
                    Save as Draft
                  </Button>
                </div>
              </form>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}