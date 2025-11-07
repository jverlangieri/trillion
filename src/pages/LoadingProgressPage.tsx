import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from 'sonner';
import { 
  Loader2,
  RotateCw,
  Download,
  Upload,
  RefreshCw,
  Clock,
  AlertCircle,
  CheckCircle,
  Copy,
  CheckCircle2,
  Eye,
  Zap,
  BarChart3,
  DollarSign,
  TrendingUp,
  FileText,
  Settings,
  User,
  Mail,
  Bell,
  Search,
  Filter,
  Play,
  Pause,
  Square,
  MoreHorizontal,
  Info,
  HelpCircle,
  Timer,
  Activity
} from 'lucide-react';
import { useState, useEffect } from 'react';

export function LoadingProgressPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [modalProgress, setModalProgress] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Simulate progress for demo
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const simulateUpload = () => {
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          toast.success("Upload completed successfully!");
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 200);
  };

  const simulateDownload = () => {
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 8;
      });
    }, 150);
  };

  const simulateModalProcess = () => {
    setIsModalOpen(true);
    setModalProgress(0);
    const interval = setInterval(() => {
      setModalProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsModalOpen(false), 1000);
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 300);
  };

  const simulateLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000);
  };

  const showToastWithSpinner = () => {
    toast.loading("Processing your request...", {
      duration: 3000,
    });
  };

  const showToastWithProgress = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      if (progress <= 100) {
        toast.loading(`Processing... ${progress}%`, {
          duration: 500,
        });
      }
      if (progress >= 100) {
        clearInterval(interval);
        toast.success("Process completed!");
      }
    }, 300);
  };

  // Usage rules data
  const usageRules = [
    {
      title: "Spinners Are Not For Long Load Times",
      description: "Spinners don't indicate how long a process will take. If used for long load times, users assume something went wrong. Lack of feedback creates uncertainty, users assume the worst. Impatience will set in, and users may look for an exit and try and redo an action.",
      icon: AlertCircle,
      color: "text-destructive"
    },
    {
      title: "The 4-Second Rule",
      description: "Don't use spinners for processes that take longer than 4 seconds. Research has found that the tolerable wait time is 4 seconds. This finding means that user behavioral intentions begin to change after 4 seconds. If you have a process that takes 1 - 4 seconds, display a spinner.",
      icon: Timer,
      color: "text-warning"
    },
    {
      title: "Progress Bars Make Long Load Times Tolerable",
      description: "Longer than 4 seconds, display a progress bar. Users are more willing to tolerate a long wait time if they see a progress bar. A progress bar sets a clear expectation of the load time. The linear visual cue allows them to see progress, which encourages them to wait. A spinner wouldn't show them how much progress they're making.",
      icon: Activity,
      color: "text-success"
    },
    {
      title: "Don't Go Progress Bar and Spinner Crazy",
      description: "Don't get in habit of using spinners and bars for every process. But if it's taking longer than expected, they need visual feedback. Not knowing what they're waiting for makes them impatient and leave.",
      icon: Info,
      color: "text-primary"
    }
  ];

  // Spinner variants with slower animations
  const spinnerVariants = [
    {
      name: "Default Spinner",
      component: <Loader2 className="h-6 w-6 animate-spin text-primary" />,
      code: '<Loader2 className="h-6 w-6 animate-spin text-primary" />',
      usage: "General loading states (1.5s rotation)"
    },
    {
      name: "Slow Spinner",
      component: <Loader2 className="h-6 w-6 animate-spin-slow text-primary" />,
      code: '<Loader2 className="h-6 w-6 animate-spin-slow text-primary" />',
      usage: "Calm loading states (2s rotation)"
    },
    {
      name: "Rotate Spinner",
      component: <RotateCw className="h-6 w-6 animate-spin text-primary" />,
      code: '<RotateCw className="h-6 w-6 animate-spin text-primary" />',
      usage: "Refresh or sync operations"
    },
    {
      name: "Small Spinner",
      component: <Loader2 className="h-4 w-4 animate-spin text-primary" />,
      code: '<Loader2 className="h-4 w-4 animate-spin text-primary" />',
      usage: "Inline loading, buttons"
    },
    {
      name: "Large Spinner",
      component: <Loader2 className="h-8 w-8 animate-spin text-primary" />,
      code: '<Loader2 className="h-8 w-8 animate-spin text-primary" />',
      usage: "Page-level loading"
    },
    {
      name: "Success Spinner",
      component: <Loader2 className="h-6 w-6 animate-spin text-success" />,
      code: '<Loader2 className="h-6 w-6 animate-spin text-success" />',
      usage: "Positive actions"
    }
  ];

  const UsageRuleCard = ({ rule }: { rule: any }) => {
    const IconComponent = rule.icon;
    return (
      <Card className="h-full">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className={`flex items-center justify-center w-10 h-10 bg-muted rounded-lg`}>
              <IconComponent className={`h-5 w-5 ${rule.color}`} />
            </div>
            <h3 className="font-semibold font-display text-lg leading-tight">{rule.title}</h3>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            {rule.description}
          </p>
        </CardContent>
      </Card>
    );
  };

  const SpinnerExample = ({ variant }: { variant: any }) => (
    <div className="flex flex-col items-center space-y-3 p-4 border border-border rounded-lg">
      <div className="flex items-center justify-center h-16 w-16 bg-muted/30 rounded-lg">
        {variant.component}
      </div>
      <div className="text-center">
        <h4 className="font-medium font-display">{variant.name}</h4>
        <p className="text-xs text-muted-foreground font-body">{variant.usage}</p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => copyToClipboard(variant.code, variant.name)}
        className="h-8 w-8 p-0"
      >
        {copiedCode === variant.name ? (
          <CheckCircle className="h-4 w-4 text-success" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <div>
            <h1 className="text-3xl font-bold font-display">Loading & Progress</h1>
            <p className="text-muted-foreground font-body">Spinners, progress bars, and loading states for user feedback</p>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20">
          Complete
        </Badge>
      </div>

      {/* Usage Rules - Four Column Grid */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {usageRules.map((rule) => (
            <UsageRuleCard key={rule.title} rule={rule} />
          ))}
        </div>
      </section>

      {/* Spinner Variants */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Loader2 className="h-5 w-5 mr-2 text-primary animate-spin" />
              Spinner Variants
            </CardTitle>
            <CardDescription className="font-body">
              Different spinner styles and speeds for various loading contexts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {spinnerVariants.map((variant) => (
                <SpinnerExample key={variant.name} variant={variant} />
              ))}
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Spinner Implementation</h4>
              <div className="p-4 bg-muted/30 rounded-lg">
                <code className="text-sm font-mono block mb-4">
                  {`// Default spinner (1.5s rotation)
<Loader2 className="h-6 w-6 animate-spin text-primary" />

// Slow spinner (2s rotation)
<Loader2 className="h-6 w-6 animate-spin-slow text-primary" />

// Fast spinner (1s rotation) - use sparingly
<Loader2 className="h-6 w-6 animate-spin-fast text-primary" />

// In button
<Button disabled>
  <Loader2 className="h-4 w-4 animate-spin mr-2" />
  Loading...
</Button>

// Page loading
<div className="flex items-center justify-center min-h-[200px]">
  <Loader2 className="h-8 w-8 animate-spin text-primary" />
</div>`}
                </code>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground font-body">Spinner implementations with improved timing</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(`// Default spinner (1.5s rotation)
<Loader2 className="h-6 w-6 animate-spin text-primary" />

// Slow spinner (2s rotation)
<Loader2 className="h-6 w-6 animate-spin-slow text-primary" />

// Fast spinner (1s rotation) - use sparingly
<Loader2 className="h-6 w-6 animate-spin-fast text-primary" />

// In button
<Button disabled>
  <Loader2 className="h-4 w-4 animate-spin mr-2" />
  Loading...
</Button>

// Page loading
<div className="flex items-center justify-center min-h-[200px]">
  <Loader2 className="h-8 w-8 animate-spin text-primary" />
</div>`, 'spinner-implementation')}
                    >
                      {copiedCode === 'spinner-implementation' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Progress Bars */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Activity className="h-5 w-5 mr-2 text-primary" />
              Progress Bars
            </CardTitle>
            <CardDescription className="font-body">
              Linear progress indicators for processes longer than 4 seconds
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Basic Progress Bar */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Basic Progress Bar</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium font-body">Processing...</span>
                      <span className="text-sm text-muted-foreground font-mono">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium font-body">Upload Progress</span>
                      <span className="text-sm text-muted-foreground font-mono">{Math.round(uploadProgress)}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-3" />
                    <Button 
                      onClick={simulateUpload} 
                      size="sm" 
                      className="mt-2"
                      disabled={uploadProgress > 0 && uploadProgress < 100}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Start Upload
                    </Button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium font-body">Download Progress</span>
                      <span className="text-sm text-muted-foreground font-mono">{Math.round(downloadProgress)}%</span>
                    </div>
                    <Progress value={downloadProgress} className="h-4" />
                    <Button 
                      onClick={simulateDownload} 
                      size="sm" 
                      variant="outline" 
                      className="mt-2"
                      disabled={downloadProgress > 0 && downloadProgress < 100}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Start Download
                    </Button>
                  </div>
                </div>
              </div>

              {/* Colored Progress Bars */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Colored Progress Bars</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium font-body">Success Progress</span>
                      <span className="text-sm text-success font-mono">85%</span>
                    </div>
                    <Progress value={85} className="h-2 [&>div]:bg-success" />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium font-body">Warning Progress</span>
                      <span className="text-sm text-warning font-mono">45%</span>
                    </div>
                    <Progress value={45} className="h-2 [&>div]:bg-warning" />
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium font-body">Error Progress</span>
                      <span className="text-sm text-destructive font-mono">25%</span>
                    </div>
                    <Progress value={25} className="h-2 [&>div]:bg-destructive" />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Progress Bar Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Basic progress bar
<div className="flex items-center justify-between mb-2">
  <span className="text-sm font-medium">Processing...</span>
  <span className="text-sm text-muted-foreground">{progress}%</span>
</div>
<Progress value={progress} className="h-2" />

// Colored progress bar
<Progress value={85} className="h-2 [&>div]:bg-success" />

// With state management
const [progress, setProgress] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setProgress((prev) => prev >= 100 ? 0 : prev + 1);
  }, 100);
  return () => clearInterval(timer);
}, []);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Progress bar with percentage display and color variants</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Basic progress bar
<div className="flex items-center justify-between mb-2">
  <span className="text-sm font-medium">Processing...</span>
  <span className="text-sm text-muted-foreground">{progress}%</span>
</div>
<Progress value={progress} className="h-2" />

// Colored progress bar
<Progress value={85} className="h-2 [&>div]:bg-success" />

// With state management
const [progress, setProgress] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    setProgress((prev) => prev >= 100 ? 0 : prev + 1);
  }, 100);
  return () => clearInterval(timer);
}, []);`, 'progress-implementation')}
                    >
                      {copiedCode === 'progress-implementation' ? (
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

      {/* Contextual Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Contextual Examples
            </CardTitle>
            <CardDescription className="font-body">
              Loading states in different UI contexts - buttons, modals, popovers, and toasts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Button Loading States */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Button Loading States</h4>
                <div className="flex flex-wrap gap-4">
                  <Button disabled>
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    Loading...
                  </Button>
                  
                  <Button variant="outline" disabled>
                    <RotateCw className="h-4 w-4 animate-spin mr-2" />
                    Refreshing
                  </Button>
                  
                  <Button 
                    onClick={simulateLoading}
                    disabled={isLoading}
                    className="btn-primary"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Zap className="h-4 w-4 mr-2" />
                        Execute Trade
                      </>
                    )}
                  </Button>
                  
                  <Button size="sm" disabled>
                    <Loader2 className="h-3 w-3 animate-spin mr-2" />
                    Save
                  </Button>
                  
                  <Button size="lg" variant="outline" disabled>
                    <Download className="h-5 w-5 animate-spin mr-2" />
                    Downloading Report...
                  </Button>
                </div>
              </div>

              {/* Modal Loading */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Modal with Progress</h4>
                <div className="flex gap-4">
                  <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={simulateModalProcess}>
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md" aria-labelledby="report-dialog-title">
                      <DialogHeader>
                        <DialogTitle id="report-dialog-title" className="font-display">Generating Report</DialogTitle>
                        <DialogDescription className="font-body">
                          Please wait while we compile your trading data...
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="flex items-center space-x-4">
                          <Loader2 className="h-6 w-6 animate-spin text-primary" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium font-body">Processing data...</span>
                              <span className="text-sm text-muted-foreground font-mono">{Math.round(modalProgress)}%</span>
                            </div>
                            <Progress value={modalProgress} className="h-2" />
                          </div>
                        </div>
                        {modalProgress >= 100 && (
                          <div className="flex items-center space-x-2 text-success">
                            <CheckCircle className="h-5 w-5" />
                            <span className="text-sm font-medium font-body">Report generated successfully!</span>
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {/* Popover Loading */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Popover with Loading</h4>
                <div className="flex gap-4">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        View Analytics
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                      <div className="space-y-4">
                        <h4 className="font-medium font-display">Portfolio Analytics</h4>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-3">
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            <span className="text-sm font-body">Loading market data...</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <CheckCircle className="h-4 w-4 text-success" />
                            <span className="text-sm font-body">Portfolio data loaded</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Loader2 className="h-4 w-4 animate-spin text-primary" />
                            <span className="text-sm font-body">Calculating performance...</span>
                          </div>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Toast Loading */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Toast Notifications</h4>
                <div className="flex flex-wrap gap-4">
                  <Button onClick={showToastWithSpinner} variant="outline">
                    <Bell className="h-4 w-4 mr-2" />
                    Show Loading Toast
                  </Button>
                  
                  <Button onClick={showToastWithProgress} variant="outline">
                    <Activity className="h-4 w-4 mr-2" />
                    Show Progress Toast
                  </Button>
                </div>
              </div>

              {/* Page Loading */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Page Loading States</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 border border-border rounded-lg">
                    <h5 className="font-medium mb-4 font-display">Centered Loading</h5>
                    <div className="flex items-center justify-center min-h-[120px] bg-muted/30 rounded-lg">
                      <div className="text-center space-y-3">
                        <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                        <p className="text-sm text-muted-foreground font-body">Loading portfolio data...</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 border border-border rounded-lg">
                    <h5 className="font-medium mb-4 font-display">Inline Loading</h5>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        <span className="text-sm font-body">Fetching latest prices...</span>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm font-body">Market data updated</span>
                      </div>
                      <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        <span className="text-sm font-body">Syncing portfolio...</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Contextual Implementation</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Button Loading</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`<Button disabled={isLoading}>
  {isLoading ? (
    <>
      <Loader2 className="h-4 w-4 animate-spin mr-2" />
      Processing...
    </>
  ) : (
    'Submit'
  )}
</Button>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Conditional loading state in buttons</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Modal Progress</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`<DialogContent>
  <div className="flex items-center space-x-4">
    <Loader2 className="h-6 w-6 animate-spin" />
    <div className="flex-1">
      <Progress value={progress} />
      <span>{progress}%</span>
    </div>
  </div>
</DialogContent>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Progress bar in modal dialogs</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Trading Context Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <TrendingUp className="h-5 w-5 mr-2 text-primary" />
              Trading Context Examples
            </CardTitle>
            <CardDescription className="font-body">
              Loading states specific to trading and financial applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Trading Dashboard Loading */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Trading Dashboard Loading</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground font-body">Portfolio Value</span>
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      </div>
                      <div className="h-8 bg-muted rounded animate-pulse"></div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground font-body">Day's P&L</span>
                        <Loader2 className="h-4 w-4 animate-spin text-success" />
                      </div>
                      <div className="h-8 bg-muted rounded animate-pulse"></div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground font-body">Market Status</span>
                        <CheckCircle className="h-4 w-4 text-success" />
                      </div>
                      <p className="text-2xl font-bold text-success font-display">Open</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Execution */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Order Execution Progress</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h5 className="font-medium font-display">Executing Buy Order - AAPL</h5>
                      <Badge variant="warning">
                        <Clock className="h-3 w-3 mr-1" />
                        Pending
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm font-body">Order validated</span>
                        <span className="text-xs text-muted-foreground font-mono">0.2s</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm font-body">Funds verified</span>
                        <span className="text-xs text-muted-foreground font-mono">0.5s</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                        <span className="text-sm font-body">Matching with market...</span>
                        <span className="text-xs text-muted-foreground font-mono">2.1s</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="h-4 w-4 rounded-full border-2 border-muted"></div>
                        <span className="text-sm text-muted-foreground font-body">Settlement pending</span>
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium font-body">Execution Progress</span>
                        <span className="text-sm text-muted-foreground font-mono">65%</span>
                      </div>
                      <Progress value={65} className="h-2" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Sync */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Market Data Synchronization</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-medium font-display">Real-time Quotes</h5>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                        <span className="text-xs text-success font-body">Live</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {['AAPL', 'GOOGL', 'MSFT'].map((symbol) => (
                        <div key={symbol} className="flex items-center justify-between text-sm">
                          <span className="font-medium font-display">{symbol}</span>
                          <div className="flex items-center space-x-2">
                            <Loader2 className="h-3 w-3 animate-spin text-primary" />
                            <span className="text-muted-foreground font-body">Updating...</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h5 className="font-medium font-display">Portfolio Sync</h5>
                      <RefreshCw className="h-4 w-4 animate-spin text-primary" />
                    </div>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-body">Positions</span>
                          <span className="text-xs text-muted-foreground font-mono">100%</span>
                        </div>
                        <Progress value={100} className="h-1 [&>div]:bg-success" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-body">Orders</span>
                          <span className="text-xs text-muted-foreground font-mono">75%</span>
                        </div>
                        <Progress value={75} className="h-1" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-body">Transactions</span>
                          <span className="text-xs text-muted-foreground font-mono">45%</span>
                        </div>
                        <Progress value={45} className="h-1" />
                      </div>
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
              <CheckCircle2 className="h-5 w-5 mr-2 text-primary" />
              Best Practices
            </CardTitle>
            <CardDescription className="font-body">
              Guidelines for effective loading and progress design
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Spinner Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use for processes under 4 seconds</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Default speed: 1.5s rotation (animate-spin)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Slow speed: 2s rotation (animate-spin-slow) for calm states</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Size appropriately for context (4px for inline, 8px for page)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use semantic colors (primary, success, warning)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Disable interactive elements during loading</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Progress Bar Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use for processes longer than 4 seconds</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Always show percentage or completion status</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Update progress smoothly, not in large jumps</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use colors to indicate status (success, warning, error)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide clear completion feedback</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Animation Speed Guidelines</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Loader2 className="h-5 w-5 text-primary animate-spin" />
                    <h5 className="font-medium font-display">Default (1.5s)</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Most common use case</li>
                    <li>• Good balance of visibility and calm</li>
                    <li>• Use for general loading states</li>
                    <li>• Class: animate-spin</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Loader2 className="h-5 w-5 text-success animate-spin-slow" />
                    <h5 className="font-medium font-display">Slow (2s)</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Calm, non-urgent processes</li>
                    <li>• Background operations</li>
                    <li>• Less attention-grabbing</li>
                    <li>• Class: animate-spin-slow</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Loader2 className="h-5 w-5 text-warning animate-spin-fast" />
                    <h5 className="font-medium font-display">Fast (1s)</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Urgent or time-sensitive operations</li>
                    <li>• Use sparingly to avoid distraction</li>
                    <li>• Quick feedback needed</li>
                    <li>• Class: animate-spin-fast</li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading-Specific Considerations</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Zap className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Order Execution</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show step-by-step progress</li>
                    <li>• Include timing information</li>
                    <li>• Use status badges for clarity</li>
                    <li>• Provide cancellation options</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Activity className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Data Synchronization</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show real-time status indicators</li>
                    <li>• Use pulse animations for live data</li>
                    <li>• Display last update timestamps</li>
                    <li>• Handle connection failures gracefully</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Time-Sensitive Operations</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Show countdown timers when relevant</li>
                    <li>• Use warning colors for urgent actions</li>
                    <li>• Provide timeout notifications</li>
                    <li>• Allow manual refresh options</li>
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