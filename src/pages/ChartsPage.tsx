import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  ComposedChart,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  ReferenceLine,
  Brush
} from 'recharts';
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon,
  Activity,
  Target,
  Calendar,
  Clock,
  Eye,
  Download,
  Share,
  RefreshCw,
  Settings,
  Maximize,
  Copy,
  CheckCircle,
  Info,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import { useState } from 'react';

export function ChartsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeframe, setTimeframe] = useState('1D');
  const [chartType, setChartType] = useState('line');

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Sample stock price data
  const stockPriceData = [
    { time: '09:30', price: 148.50, volume: 125000, high: 149.20, low: 148.10, open: 148.80 },
    { time: '10:00', price: 149.25, volume: 98000, high: 149.80, low: 148.50, open: 148.50 },
    { time: '10:30', price: 150.10, volume: 156000, high: 150.50, low: 149.25, open: 149.25 },
    { time: '11:00', price: 149.75, volume: 87000, high: 150.10, low: 149.40, open: 150.10 },
    { time: '11:30', price: 150.45, volume: 112000, high: 150.90, low: 149.75, open: 149.75 },
    { time: '12:00', price: 150.25, volume: 94000, high: 150.60, low: 150.00, open: 150.45 },
    { time: '12:30', price: 151.20, volume: 134000, high: 151.50, low: 150.25, open: 150.25 },
    { time: '13:00', price: 150.80, volume: 76000, high: 151.20, low: 150.60, open: 151.20 },
    { time: '13:30', price: 151.45, volume: 145000, high: 151.80, low: 150.80, open: 150.80 },
    { time: '14:00', price: 151.90, volume: 167000, high: 152.20, low: 151.45, open: 151.45 },
    { time: '14:30', price: 152.35, volume: 189000, high: 152.70, low: 151.90, open: 151.90 },
    { time: '15:00', price: 151.85, volume: 203000, high: 152.35, low: 151.60, open: 152.35 },
    { time: '15:30', price: 152.10, volume: 234000, high: 152.40, low: 151.85, open: 151.85 },
    { time: '16:00', price: 152.25, volume: 298000, high: 152.50, low: 152.10, open: 152.10 }
  ];

  // Portfolio allocation data
  const portfolioData = [
    { name: 'Technology', value: 35, amount: 87500, color: '#106FB6' },
    { name: 'Healthcare', value: 20, amount: 50000, color: '#00A82D' },
    { name: 'Financial', value: 15, amount: 37500, color: '#F59E0B' },
    { name: 'Consumer', value: 12, amount: 30000, color: '#EF4444' },
    { name: 'Energy', value: 10, amount: 25000, color: '#8B5CF6' },
    { name: 'Cash', value: 8, amount: 20000, color: '#6B7280' }
  ];

  // Performance comparison data
  const performanceData = [
    { month: 'Jan', portfolio: 8.2, sp500: 6.1, nasdaq: 9.8 },
    { month: 'Feb', portfolio: 12.5, sp500: 8.3, nasdaq: 11.2 },
    { month: 'Mar', portfolio: 15.8, sp500: 10.7, nasdaq: 14.5 },
    { month: 'Apr', portfolio: 18.3, sp500: 12.4, nasdaq: 16.8 },
    { month: 'May', portfolio: 22.1, sp500: 14.9, nasdaq: 19.3 },
    { month: 'Jun', portfolio: 19.7, sp500: 13.2, nasdaq: 17.6 },
    { month: 'Jul', portfolio: 25.4, sp500: 16.8, nasdaq: 22.1 },
    { month: 'Aug', portfolio: 23.9, sp500: 15.3, nasdaq: 20.7 },
    { month: 'Sep', portfolio: 21.2, sp500: 14.1, nasdaq: 18.9 },
    { month: 'Oct', portfolio: 28.6, sp500: 18.7, nasdaq: 25.3 },
    { month: 'Nov', portfolio: 31.2, sp500: 20.4, nasdaq: 27.8 },
    { month: 'Dec', portfolio: 34.5, sp500: 22.1, nasdaq: 30.2 }
  ];

  // Trading volume data
  const volumeData = [
    { date: 'Mon', volume: 2.1, trades: 1250 },
    { date: 'Tue', volume: 3.4, trades: 1890 },
    { date: 'Wed', volume: 2.8, trades: 1560 },
    { date: 'Thu', volume: 4.2, trades: 2340 },
    { date: 'Fri', volume: 5.1, trades: 2890 },
    { date: 'Sat', volume: 1.2, trades: 680 },
    { date: 'Sun', volume: 0.8, trades: 420 }
  ];

  // Risk metrics data
  const riskData = [
    { metric: 'Sharpe Ratio', current: 1.85, benchmark: 1.42, target: 2.0 },
    { metric: 'Beta', current: 0.92, benchmark: 1.0, target: 0.8 },
    { metric: 'Max Drawdown', current: -8.5, benchmark: -12.3, target: -10.0 },
    { metric: 'Volatility', current: 14.2, benchmark: 16.8, target: 12.0 }
  ];

  // Custom tooltip for financial data
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
          <p className="font-medium font-display mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm font-body" style={{ color: entry.color }}>
              {entry.name}: {typeof entry.value === 'number' ? 
                (entry.name.includes('$') || entry.name.includes('Price') ? 
                  `$${entry.value.toFixed(2)}` : 
                  entry.value.toLocaleString()
                ) : entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Custom label for pie chart
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        className="text-xs font-medium font-body"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BarChart3 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Charts & Data Visualization</h1>
            <p className="text-muted-foreground font-body">Interactive charts and graphs for financial data analysis</p>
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
                  <LineChartIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Price Charts</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Real-time stock prices with technical indicators
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <PieChartIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Portfolio Allocation</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Asset distribution and sector allocation views
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Performance Tracking</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Portfolio performance vs benchmarks over time
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Activity className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Trading Volume</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Volume analysis and trading activity metrics
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Stock Price Chart */}
      <section>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center font-display">
                  <LineChartIcon className="h-5 w-5 mr-2 text-primary" />
                  Stock Price Chart - AAPL
                </CardTitle>
                <CardDescription className="font-body">
                  Real-time price movement with volume indicators
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Select value={timeframe} onValueChange={setTimeframe}>
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1D">1D</SelectItem>
                    <SelectItem value="1W">1W</SelectItem>
                    <SelectItem value="1M">1M</SelectItem>
                    <SelectItem value="1Y">1Y</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Price Summary */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted/30 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground font-body">Current Price</p>
                  <p className="text-2xl font-bold font-display text-success">$152.25</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-body">Change</p>
                  <p className="text-lg font-semibold font-display text-success">+$3.75 (+2.53%)</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-body">Volume</p>
                  <p className="text-lg font-semibold font-display">2.1M</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground font-body">Day Range</p>
                  <p className="text-lg font-semibold font-display">$148.10 - $152.50</p>
                </div>
              </div>

              {/* Price Chart */}
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={stockPriceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="time" 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      fontFamily="Roboto"
                    />
                    <YAxis 
                      yAxisId="price"
                      orientation="right"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      fontFamily="Roboto"
                      tickFormatter={(value) => `$${value}`}
                    />
                    <YAxis 
                      yAxisId="volume"
                      orientation="left"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      fontFamily="Roboto"
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      yAxisId="volume"
                      dataKey="volume" 
                      fill="hsl(var(--muted))" 
                      opacity={0.3}
                      name="Volume"
                    />
                    <Area
                      yAxisId="price"
                      type="monotone"
                      dataKey="price"
                      stroke="#106FB6"
                      fill="#106FB6"
                      fillOpacity={0.1}
                      strokeWidth={2}
                      name="Price ($)"
                    />
                    <Line
                      yAxisId="price"
                      type="monotone"
                      dataKey="price"
                      stroke="#106FB6"
                      strokeWidth={3}
                      dot={{ fill: '#106FB6', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: '#106FB6', strokeWidth: 2 }}
                      name="Price ($)"
                    />
                    <ReferenceLine 
                      yAxisId="price"
                      y={150} 
                      stroke="#F59E0B" 
                      strokeDasharray="5 5" 
                      label={{ value: "Support $150", position: "topLeft" }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* Chart Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#106FB6] rounded"></div>
                    <span className="text-sm font-body">Price</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-muted rounded"></div>
                    <span className="text-sm font-body">Volume</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-1 bg-warning rounded"></div>
                    <span className="text-sm font-body">Support Level</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Portfolio Allocation */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <PieChartIcon className="h-5 w-5 mr-2 text-primary" />
              Portfolio Allocation
            </CardTitle>
            <CardDescription className="font-body">
              Asset distribution across sectors and asset classes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Pie Chart */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Sector Allocation</h4>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={portfolioData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={renderCustomLabel}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {portfolioData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: any, name: any) => [`${value}%`, name]}
                        labelFormatter={(label) => `Sector: ${label}`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Allocation Details */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Allocation Details</h4>
                <div className="space-y-4">
                  {portfolioData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: item.color }}
                        />
                        <div>
                          <p className="font-medium font-display">{item.name}</p>
                          <p className="text-sm text-muted-foreground font-body">{item.value}% allocation</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold font-display">${item.amount.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground font-body">
                          {((item.amount / 250000) * 100).toFixed(1)}% of total
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-medium font-display">Total Portfolio Value</span>
                    <span className="text-xl font-bold font-display text-primary">$250,000</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Performance Comparison */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <TrendingUp className="h-5 w-5 mr-2 text-primary" />
              Performance Comparison
            </CardTitle>
            <CardDescription className="font-body">
              Portfolio performance vs market benchmarks (YTD)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Performance Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Target className="h-5 w-5 text-success" />
                    <span className="font-medium font-display">Your Portfolio</span>
                  </div>
                  <p className="text-2xl font-bold font-display text-success">+34.5%</p>
                  <p className="text-sm text-muted-foreground font-body">Outperforming by 12.4%</p>
                </div>
                <div className="p-4 bg-muted/30 border border-border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <BarChart3 className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium font-display">S&P 500</span>
                  </div>
                  <p className="text-2xl font-bold font-display">+22.1%</p>
                  <p className="text-sm text-muted-foreground font-body">Market benchmark</p>
                </div>
                <div className="p-4 bg-muted/30 border border-border rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Activity className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium font-display">NASDAQ</span>
                  </div>
                  <p className="text-2xl font-bold font-display">+30.2%</p>
                  <p className="text-sm text-muted-foreground font-body">Tech benchmark</p>
                </div>
              </div>

              {/* Performance Chart */}
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="month" 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      fontFamily="Roboto"
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      fontFamily="Roboto"
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      formatter={(value: any) => [`${value}%`, '']}
                      labelFormatter={(label) => `Month: ${label}`}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="portfolio"
                      stroke="#00A82D"
                      strokeWidth={3}
                      dot={{ fill: '#00A82D', strokeWidth: 2, r: 4 }}
                      name="Your Portfolio"
                    />
                    <Line
                      type="monotone"
                      dataKey="sp500"
                      stroke="#6B7280"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: '#6B7280', strokeWidth: 2, r: 3 }}
                      name="S&P 500"
                    />
                    <Line
                      type="monotone"
                      dataKey="nasdaq"
                      stroke="#106FB6"
                      strokeWidth={2}
                      strokeDasharray="3 3"
                      dot={{ fill: '#106FB6', strokeWidth: 2, r: 3 }}
                      name="NASDAQ"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Trading Volume & Risk Metrics */}
      <section>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Trading Volume */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Activity className="h-5 w-5 mr-2 text-primary" />
                Weekly Trading Volume
              </CardTitle>
              <CardDescription className="font-body">
                Trading activity and volume analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={volumeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="date" 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      fontFamily="Roboto"
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      fontFamily="Roboto"
                      tickFormatter={(value) => `${value}M`}
                    />
                    <Tooltip 
                      formatter={(value: any, name: any) => [
                        name === 'volume' ? `${value}M` : value.toLocaleString(),
                        name === 'volume' ? 'Volume' : 'Trades'
                      ]}
                    />
                    <Bar 
                      dataKey="volume" 
                      fill="#106FB6" 
                      radius={[4, 4, 0, 0]}
                      name="volume"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground font-body">Avg Daily Volume</p>
                  <p className="font-semibold font-display">2.8M shares</p>
                </div>
                <div>
                  <p className="text-muted-foreground font-body">Total Trades</p>
                  <p className="font-semibold font-display">11,030</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Risk Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center font-display">
                <Target className="h-5 w-5 mr-2 text-primary" />
                Risk Metrics
              </CardTitle>
              <CardDescription className="font-body">
                Portfolio risk analysis and benchmarks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {riskData.map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium font-display">{metric.metric}</span>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="text-muted-foreground font-body">
                          Target: {metric.target > 0 ? '+' : ''}{metric.target}
                        </span>
                        <span className={`font-semibold ${
                          metric.current > metric.benchmark ? 'text-success' : 'text-destructive'
                        }`}>
                          {metric.current > 0 ? '+' : ''}{metric.current}
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          metric.current > metric.benchmark ? 'bg-success' : 'bg-destructive'
                        }`}
                        style={{ 
                          width: `${Math.min(Math.abs(metric.current / metric.target) * 100, 100)}%` 
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground font-body">
                      <span>Benchmark: {metric.benchmark > 0 ? '+' : ''}{metric.benchmark}</span>
                      <span>{Math.abs(metric.current - metric.benchmark).toFixed(2)} vs benchmark</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Implementation Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Implementation Examples
            </CardTitle>
            <CardDescription className="font-body">
              Code examples for implementing charts with Recharts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Basic Line Chart */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Stock Price Line Chart</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StockChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
      <XAxis 
        dataKey="time" 
        stroke="hsl(var(--muted-foreground))"
        fontSize={12}
      />
      <YAxis 
        stroke="hsl(var(--muted-foreground))"
        fontSize={12}
        tickFormatter={(value) => \`$\${value}\`}
      />
      <Tooltip 
        formatter={(value) => [\`$\${value.toFixed(2)}\`, 'Price']}
        labelFormatter={(label) => \`Time: \${label}\`}
      />
      <Line
        type="monotone"
        dataKey="price"
        stroke="#106FB6"
        strokeWidth={3}
        dot={{ fill: '#106FB6', strokeWidth: 2, r: 4 }}
        activeDot={{ r: 6, stroke: '#106FB6', strokeWidth: 2 }}
      />
    </LineChart>
  </ResponsiveContainer>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic line chart for stock prices with mT-Blue styling</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StockChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
      <XAxis 
        dataKey="time" 
        stroke="hsl(var(--muted-foreground))"
        fontSize={12}
      />
      <YAxis 
        stroke="hsl(var(--muted-foreground))"
        fontSize={12}
        tickFormatter={(value) => \`$\${value}\`}
      />
      <Tooltip 
        formatter={(value) => [\`$\${value.toFixed(2)}\`, 'Price']}
        labelFormatter={(label) => \`Time: \${label}\`}
      />
      <Line
        type="monotone"
        dataKey="price"
        stroke="#106FB6"
        strokeWidth={3}
        dot={{ fill: '#106FB6', strokeWidth: 2, r: 4 }}
        activeDot={{ r: 6, stroke: '#106FB6', strokeWidth: 2 }}
      />
    </LineChart>
  </ResponsiveContainer>
);`, 'line-chart')}
                    >
                      {copiedCode === 'line-chart' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Portfolio Pie Chart */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Portfolio Allocation Pie Chart</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const portfolioData = [
  { name: 'Technology', value: 35, color: '#106FB6' },
  { name: 'Healthcare', value: 20, color: '#00A82D' },
  { name: 'Financial', value: 15, color: '#F59E0B' },
  // ... more data
];

const PortfolioPieChart = () => (
  <ResponsiveContainer width="100%" height={400}>
    <PieChart>
      <Pie
        data={portfolioData}
        cx="50%"
        cy="50%"
        outerRadius={120}
        fill="#8884d8"
        dataKey="value"
        label={({ name, percent }) => \`\${name} \${(percent * 100).toFixed(0)}%\`}
      >
        {portfolioData.map((entry, index) => (
          <Cell key={\`cell-\${index}\`} fill={entry.color} />
        ))}
      </Pie>
      <Tooltip 
        formatter={(value) => [\`\${value}%\`, 'Allocation']}
      />
    </PieChart>
  </ResponsiveContainer>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Pie chart for portfolio allocation with custom colors</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const portfolioData = [
  { name: 'Technology', value: 35, color: '#106FB6' },
  { name: 'Healthcare', value: 20, color: '#00A82D' },
  { name: 'Financial', value: 15, color: '#F59E0B' },
  // ... more data
];

const PortfolioPieChart = () => (
  <ResponsiveContainer width="100%" height={400}>
    <PieChart>
      <Pie
        data={portfolioData}
        cx="50%"
        cy="50%"
        outerRadius={120}
        fill="#8884d8"
        dataKey="value"
        label={({ name, percent }) => \`\${name} \${(percent * 100).toFixed(0)}%\`}
      >
        {portfolioData.map((entry, index) => (
          <Cell key={\`cell-\${index}\`} fill={entry.color} />
        ))}
      </Pie>
      <Tooltip 
        formatter={(value) => [\`\${value}%\`, 'Allocation']}
      />
    </PieChart>
  </ResponsiveContainer>
);`, 'pie-chart')}
                    >
                      {copiedCode === 'pie-chart' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Composed Chart */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Price & Volume Composed Chart</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PriceVolumeChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <ComposedChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
      <YAxis 
        yAxisId="price"
        orientation="right"
        stroke="hsl(var(--muted-foreground))"
        tickFormatter={(value) => \`$\${value}\`}
      />
      <YAxis 
        yAxisId="volume"
        orientation="left"
        stroke="hsl(var(--muted-foreground))"
        tickFormatter={(value) => \`\${(value / 1000).toFixed(0)}K\`}
      />
      <Tooltip />
      <Bar 
        yAxisId="volume"
        dataKey="volume" 
        fill="hsl(var(--muted))" 
        opacity={0.3}
      />
      <Line
        yAxisId="price"
        type="monotone"
        dataKey="price"
        stroke="#106FB6"
        strokeWidth={3}
      />
    </ComposedChart>
  </ResponsiveContainer>
);`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Combined price and volume chart with dual Y-axes</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const PriceVolumeChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={400}>
    <ComposedChart data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
      <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
      <YAxis 
        yAxisId="price"
        orientation="right"
        stroke="hsl(var(--muted-foreground))"
        tickFormatter={(value) => \`$\${value}\`}
      />
      <YAxis 
        yAxisId="volume"
        orientation="left"
        stroke="hsl(var(--muted-foreground))"
        tickFormatter={(value) => \`\${(value / 1000).toFixed(0)}K\`}
      />
      <Tooltip />
      <Bar 
        yAxisId="volume"
        dataKey="volume" 
        fill="hsl(var(--muted))" 
        opacity={0.3}
      />
      <Line
        yAxisId="price"
        type="monotone"
        dataKey="price"
        stroke="#106FB6"
        strokeWidth={3}
      />
    </ComposedChart>
  </ResponsiveContainer>
);`, 'composed-chart')}
                    >
                      {copiedCode === 'composed-chart' ? (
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
              Guidelines for effective chart design and data visualization
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent color schemes aligned with your brand</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Ensure sufficient contrast for accessibility</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include clear labels and legends</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use appropriate chart types for your data</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Implement responsive design for all screen sizes</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Financial Data Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Format currency values consistently ($1,234.56)</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use green for gains and red for losses</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include percentage changes alongside absolute values</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Show time stamps for real-time data</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide context with reference lines and benchmarks</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Chart Type Recommendations</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <LineChartIcon className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Line Charts</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Stock price movements</li>
                    <li>• Performance over time</li>
                    <li>• Trend analysis</li>
                    <li>• Benchmark comparisons</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <PieChartIcon className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Pie Charts</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Portfolio allocation</li>
                    <li>• Sector distribution</li>
                    <li>• Asset class breakdown</li>
                    <li>• Expense categories</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <BarChart3 className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Bar Charts</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Trading volume</li>
                    <li>• Comparative analysis</li>
                    <li>• Risk metrics</li>
                    <li>• Performance rankings</li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold font-display text-blue-900">Recharts Integration</h4>
              </div>
              <p className="text-sm text-blue-800 font-body mb-3">
                Recharts is already included in your project and provides excellent TypeScript support. 
                Key benefits for trading platforms:
              </p>
              <ul className="text-sm text-blue-800 font-body space-y-1">
                <li>• Responsive design out of the box</li>
                <li>• Customizable tooltips and legends</li>
                <li>• Support for real-time data updates</li>
                <li>• Accessibility features built-in</li>
                <li>• Extensive chart type library</li>
                <li>• Easy integration with React state management</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}