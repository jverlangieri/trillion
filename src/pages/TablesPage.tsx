import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { 
  MoreHorizontal,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Copy,
  CheckCircle,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Grid3X3,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  User,
  FileText,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useState } from 'react';

export function TablesPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Sample trading data
  const tradingData = [
    {
      id: 1,
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 150.25,
      change: 2.34,
      changePercent: 1.58,
      volume: '2.5M',
      marketCap: '2.45T',
      status: 'Active',
      lastUpdated: '2 min ago',
      type: 'Stock'
    },
    {
      id: 2,
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      price: 2845.67,
      change: -15.23,
      changePercent: -0.53,
      volume: '1.2M',
      marketCap: '1.85T',
      status: 'Active',
      lastUpdated: '1 min ago',
      type: 'Stock'
    },
    {
      id: 3,
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      price: 342.89,
      change: 5.67,
      changePercent: 1.68,
      volume: '3.1M',
      marketCap: '2.55T',
      status: 'Active',
      lastUpdated: '3 min ago',
      type: 'Stock'
    },
    {
      id: 4,
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      price: 245.67,
      change: -12.45,
      changePercent: -4.82,
      volume: '8.7M',
      marketCap: '780B',
      status: 'Volatile',
      lastUpdated: '1 min ago',
      type: 'Stock'
    },
    {
      id: 5,
      symbol: 'AMZN',
      name: 'Amazon.com Inc.',
      price: 3234.56,
      change: 45.23,
      changePercent: 1.42,
      volume: '2.8M',
      marketCap: '1.65T',
      status: 'Active',
      lastUpdated: '2 min ago',
      type: 'Stock'
    },
    {
      id: 6,
      symbol: 'NVDA',
      name: 'NVIDIA Corp.',
      price: 456.78,
      change: 23.45,
      changePercent: 5.41,
      volume: '12.3M',
      marketCap: '1.12T',
      status: 'Active',
      lastUpdated: '1 min ago',
      type: 'Stock'
    },
    {
      id: 7,
      symbol: 'META',
      name: 'Meta Platforms Inc.',
      price: 298.45,
      change: -8.76,
      changePercent: -2.85,
      volume: '4.5M',
      marketCap: '785B',
      status: 'Active',
      lastUpdated: '4 min ago',
      type: 'Stock'
    },
    {
      id: 8,
      symbol: 'NFLX',
      name: 'Netflix Inc.',
      price: 387.92,
      change: 12.34,
      changePercent: 3.28,
      volume: '1.9M',
      marketCap: '172B',
      status: 'Active',
      lastUpdated: '3 min ago',
      type: 'Stock'
    },
    {
      id: 9,
      symbol: 'AMD',
      name: 'Advanced Micro Devices',
      price: 98.76,
      change: -3.21,
      changePercent: -3.15,
      volume: '6.2M',
      marketCap: '159B',
      status: 'Active',
      lastUpdated: '2 min ago',
      type: 'Stock'
    },
    {
      id: 10,
      symbol: 'INTC',
      name: 'Intel Corporation',
      price: 45.67,
      change: 1.23,
      changePercent: 2.77,
      volume: '5.4M',
      marketCap: '186B',
      status: 'Active',
      lastUpdated: '5 min ago',
      type: 'Stock'
    }
  ];

  const totalItems = 73; // Total records as shown in your image
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const SortIcon = ({ column }: { column: string }) => {
    if (sortColumn !== column) {
      return <ArrowUpDown className="h-4 w-4 text-white/70" />;
    }
    return sortDirection === 'asc' ? 
      <ArrowUp className="h-4 w-4 text-white" /> : 
      <ArrowDown className="h-4 w-4 text-white" />;
  };

  const Pagination = () => {
    const getPageNumbers = () => {
      const pages = [];
      const maxVisiblePages = 7;
      
      if (totalPages <= maxVisiblePages) {
        for (let i = 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        if (currentPage <= 4) {
          for (let i = 1; i <= 5; i++) {
            pages.push(i);
          }
          pages.push('...');
          pages.push(totalPages);
        } else if (currentPage >= totalPages - 3) {
          pages.push(1);
          pages.push('...');
          for (let i = totalPages - 4; i <= totalPages; i++) {
            pages.push(i);
          }
        } else {
          pages.push(1);
          pages.push('...');
          for (let i = currentPage - 1; i <= currentPage + 1; i++) {
            pages.push(i);
          }
          pages.push('...');
          pages.push(totalPages);
        }
      }
      
      return pages;
    };

    return (
      <div className="flex items-center justify-between px-2 py-4">
        <div className="flex items-center space-x-4">
          <p className="text-sm text-muted-foreground font-body">
            Records {startItem} - {endItem} of {totalItems}
          </p>
          <div className="flex items-center space-x-2">
            <p className="text-sm text-muted-foreground font-body">Display</p>
            <Select value={itemsPerPage.toString()} onValueChange={(value) => setItemsPerPage(Number(value))}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className="h-8 w-8 p-0"
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="h-8 w-8 p-0"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex items-center space-x-1">
            {getPageNumbers().map((page, index) => (
              <div key={index}>
                {page === '...' ? (
                  <span className="px-2 text-muted-foreground">...</span>
                ) : (
                  <Button
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page as number)}
                    className="h-8 w-8 p-0"
                  >
                    {page}
                  </Button>
                )}
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="h-8 w-8 p-0"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className="h-8 w-8 p-0"
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>

          <div className="flex items-center space-x-2 ml-4">
            <p className="text-sm text-muted-foreground font-body">Page</p>
            <Select value={currentPage.toString()} onValueChange={(value) => setCurrentPage(Number(value))}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: totalPages }, (_, i) => (
                  <SelectItem key={i + 1} value={(i + 1).toString()}>
                    {i + 1}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-muted-foreground font-body">of {totalPages}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Grid3X3 className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Tables & Pagination</h1>
            <p className="text-muted-foreground font-body">Data tables with sorting, filtering, and pagination</p>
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
                  <Grid3X3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Data Tables</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Structured data display with sorting and filtering capabilities
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <ArrowUpDown className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Sorting</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Click column headers to sort data ascending or descending
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <ChevronRight className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Pagination</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Navigate through large datasets with page controls
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Table Variants */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Grid3X3 className="h-5 w-5 mr-2 text-primary" />
              Table Variants
            </CardTitle>
            <CardDescription className="font-body">
              Different table styles for various use cases
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Default Table */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Default Table</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-primary hover:bg-primary">
                        <TableHead className="font-semibold text-primary-foreground font-display">Symbol</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Company</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Price</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Change</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tradingData.slice(0, 3).map((stock) => (
                        <TableRow key={stock.id} className="hover:!bg-primary-50 hover:!text-primary-700">
                          <TableCell className="font-medium font-display">{stock.symbol}</TableCell>
                          <TableCell className="font-body">{stock.name}</TableCell>
                          <TableCell className="font-mono">${stock.price.toFixed(2)}</TableCell>
                          <TableCell className={stock.change >= 0 ? 'text-success' : 'text-destructive'}>
                            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                          </TableCell>
                          <TableCell>
                            <Badge variant={stock.status === 'Active' ? 'success' : 'warning'}>
                              {stock.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Striped Table */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Striped Table (Alternating Rows)</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-primary hover:bg-primary">
                        <TableHead className="font-semibold text-primary-foreground font-display">Symbol</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Company</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Price</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Volume</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Market Cap</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tradingData.slice(0, 5).map((stock, index) => (
                        <TableRow 
                          key={stock.id} 
                          className={`hover:!bg-primary-50 hover:!text-primary-700 ${
                            index % 2 === 0 
                              ? 'bg-background dark:bg-primary-900' 
                              : 'bg-primary-50 dark:bg-primary-800'
                          }`}
                        >
                          <TableCell className="font-medium font-display">{stock.symbol}</TableCell>
                          <TableCell className="font-body">{stock.name}</TableCell>
                          <TableCell className="font-mono">${stock.price.toFixed(2)}</TableCell>
                          <TableCell className="font-body">{stock.volume}</TableCell>
                          <TableCell className="font-body">{stock.marketCap}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>

              {/* Bordered Table */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Bordered Table</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-primary hover:bg-primary">
                        <TableHead className="font-semibold text-primary-foreground font-display border-r border-primary-foreground/20">Symbol</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display border-r border-primary-foreground/20">Company</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display border-r border-primary-foreground/20">Price</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display border-r border-primary-foreground/20">Change</TableHead>
                        <TableHead className="font-semibold text-primary-foreground font-display">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tradingData.slice(0, 4).map((stock) => (
                        <TableRow key={stock.id} className="hover:!bg-primary-50 hover:!text-primary-700 border-b border-border">
                          <TableCell className="font-medium font-display border-r border-border">{stock.symbol}</TableCell>
                          <TableCell className="font-body border-r border-border">{stock.name}</TableCell>
                          <TableCell className="font-mono border-r border-border">${stock.price.toFixed(2)}</TableCell>
                          <TableCell className={`border-r border-border ${stock.change >= 0 ? 'text-success' : 'text-destructive'}`}>
                            {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Interactive Table with Sorting and Pagination */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ArrowUpDown className="h-5 w-5 mr-2 text-primary" />
              Interactive Table with Sorting & Pagination
            </CardTitle>
            <CardDescription className="font-body">
              Full-featured data table with sorting, filtering, and pagination controls
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Table Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search stocks..."
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              {/* Table */}
              <div className="border border-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-primary hover:bg-primary">
                      <TableHead className="font-semibold text-primary-foreground font-display">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('symbol')}
                          className="h-auto p-0 font-semibold font-display text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
                        >
                          Symbol
                          <SortIcon column="symbol" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold text-primary-foreground font-display">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('name')}
                          className="h-auto p-0 font-semibold font-display text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
                        >
                          Company
                          <SortIcon column="name" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold text-primary-foreground font-display">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('price')}
                          className="h-auto p-0 font-semibold font-display text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
                        >
                          Price
                          <SortIcon column="price" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold text-primary-foreground font-display">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('change')}
                          className="h-auto p-0 font-semibold font-display text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
                        >
                          Change
                          <SortIcon column="change" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold text-primary-foreground font-display">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleSort('volume')}
                          className="h-auto p-0 font-semibold font-display text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
                        >
                          Volume
                          <SortIcon column="volume" />
                        </Button>
                      </TableHead>
                      <TableHead className="font-semibold text-primary-foreground font-display">Status</TableHead>
                      <TableHead className="font-semibold text-primary-foreground font-display">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tradingData.slice(0, itemsPerPage).map((stock, index) => (
                      <TableRow 
                        key={stock.id} 
                        className={`hover:!bg-primary-50 hover:!text-primary-700 ${
                          index % 2 === 0 
                            ? 'bg-background dark:bg-primary-900' 
                            : 'bg-primary-50 dark:bg-primary-800'
                        }`}
                      >
                        <TableCell className="font-medium font-display">{stock.symbol}</TableCell>
                        <TableCell className="font-body">{stock.name}</TableCell>
                        <TableCell className="font-mono">${stock.price.toFixed(2)}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {stock.change >= 0 ? (
                              <TrendingUp className="h-4 w-4 text-success" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-destructive" />
                            )}
                            <span className={stock.change >= 0 ? 'text-success' : 'text-destructive'}>
                              {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="font-body">{stock.volume}</TableCell>
                        <TableCell>
                          <Badge variant={stock.status === 'Active' ? 'success' : 'warning'}>
                            {stock.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              <Pagination />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Implementation Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <FileText className="h-5 w-5 mr-2 text-primary" />
              Implementation Examples
            </CardTitle>
            <CardDescription className="font-body">
              Code examples for implementing tables and pagination
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Basic Table */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Basic Table Structure</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Table>
  <TableHeader>
    <TableRow className="bg-primary hover:bg-primary">
      <TableHead className="font-semibold text-primary-foreground">Symbol</TableHead>
      <TableHead className="font-semibold text-primary-foreground">Price</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow className="hover:!bg-primary-50 hover:!text-primary-700">
      <TableCell className="font-medium">AAPL</TableCell>
      <TableCell>$150.25</TableCell>
    </TableRow>
  </TableBody>
</Table>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Table with primary header and hover colors using !important</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Table>
  <TableHeader>
    <TableRow className="bg-primary hover:bg-primary">
      <TableHead className="font-semibold text-primary-foreground">Symbol</TableHead>
      <TableHead className="font-semibold text-primary-foreground">Price</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow className="hover:!bg-primary-50 hover:!text-primary-700">
      <TableCell className="font-medium">AAPL</TableCell>
      <TableCell>$150.25</TableCell>
    </TableRow>
  </TableBody>
</Table>`, 'basic-table')}
                    >
                      {copiedCode === 'basic-table' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Dark Mode Striped Table */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Dark Mode Striped Table with Fixed Hover</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`{data.map((item, index) => (
  <TableRow 
    key={item.id} 
    className={\`hover:!bg-primary-50 hover:!text-primary-700 \${
      index % 2 === 0 
        ? 'bg-background dark:bg-primary-900' 
        : 'bg-primary-50 dark:bg-primary-800'
    }\`}
  >
    <TableCell>{item.symbol}</TableCell>
    <TableCell>{item.price}</TableCell>
  </TableRow>
))}`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Using !important to override alternating row colors on hover</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`{data.map((item, index) => (
  <TableRow 
    key={item.id} 
    className={\`hover:!bg-primary-50 hover:!text-primary-700 \${
      index % 2 === 0 
        ? 'bg-background dark:bg-primary-900' 
        : 'bg-primary-50 dark:bg-primary-800'
    }\`}
  >
    <TableCell>{item.symbol}</TableCell>
    <TableCell>{item.price}</TableCell>
  </TableRow>
))}`, 'dark-mode-table')}
                    >
                      {copiedCode === 'dark-mode-table' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Sortable Header */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Sortable Header</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<TableHead className="font-semibold text-primary-foreground font-display">
  <Button
    variant="ghost"
    size="sm"
    onClick={() => handleSort('price')}
    className="h-auto p-0 font-semibold font-display text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
  >
    Price
    <SortIcon column="price" />
  </Button>
</TableHead>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Sortable header with white text on primary background</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<TableHead className="font-semibold text-primary-foreground font-display">
  <Button
    variant="ghost"
    size="sm"
    onClick={() => handleSort('price')}
    className="h-auto p-0 font-semibold font-display text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
  >
    Price
    <SortIcon column="price" />
  </Button>
</TableHead>`, 'sortable-header')}
                    >
                      {copiedCode === 'sortable-header' ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Pagination Component */}
              <div>
                <h4 className="font-semibold mb-3 font-display">Pagination Component</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`const Pagination = () => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex items-center justify-between px-2 py-4">
      <div className="flex items-center space-x-4">
        <p className="text-sm text-muted-foreground">
          Records {startItem} - {endItem} of {totalItems}
        </p>
        <Select value={itemsPerPage.toString()}>
          <SelectTrigger className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="25">25</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm" disabled={currentPage === 1}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        {/* Page numbers */}
        <Button variant="outline" size="sm" disabled={currentPage === totalPages}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Complete pagination component with controls</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`const Pagination = () => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="flex items-center justify-between px-2 py-4">
      <div className="flex items-center space-x-4">
        <p className="text-sm text-muted-foreground">
          Records {startItem} - {endItem} of {totalItems}
        </p>
        <Select value={itemsPerPage.toString()}>
          <SelectTrigger className="w-20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="25">25</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm" disabled={currentPage === 1}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        {/* Page numbers */}
        <Button variant="outline" size="sm" disabled={currentPage === totalPages}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};`, 'pagination-component')}
                    >
                      {copiedCode === 'pagination-component' ? (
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
              Guidelines for effective table and pagination design
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Table Design</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use consistent row heights and padding for better readability</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Implement hover states with !important to override alternating colors</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use alternating row colors for large datasets</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Align numerical data to the right for easy comparison</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use brand colors for headers to maintain consistency</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Pagination</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Show current page context (e.g., "Page 1 of 7")</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Display record count and range information</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide options to change items per page</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include first/last page navigation for large datasets</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Disable navigation buttons when not applicable</span>
                  </li>
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Dark Mode Considerations</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h5 className="font-medium font-display mb-3">Light Mode Colors</h5>
                  <ul className="text-sm font-body space-y-2">
                    <li className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-background border border-gray-300 rounded"></div>
                      <span>Even rows: bg-background</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-primary-50 rounded"></div>
                      <span>Odd rows: bg-primary-50</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-primary-50 rounded"></div>
                      <span>Hover: bg-primary-50</span>
                    </li>
                  </ul>
                </div>
                
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h5 className="font-medium font-display mb-3">Dark Mode Colors</h5>
                  <ul className="text-sm font-body space-y-2">
                    <li className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-primary-900 border border-gray-600 rounded"></div>
                      <span>Even rows: bg-primary-900</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-primary-800 rounded"></div>
                      <span>Odd rows: bg-primary-800</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-primary-700 rounded"></div>
                      <span>Hover text: text-primary-700</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
              <div className="flex items-center space-x-3 mb-3">
                <AlertCircle className="h-5 w-5 text-warning" />
                <h4 className="font-semibold font-display text-warning-foreground">Hover Color Fix</h4>
              </div>
              <p className="text-sm text-warning-foreground font-body mb-3">
                The hover colors now use <code className="bg-warning/10 px-1 rounded">!important</code> to override the specific 
                alternating row background colors. This ensures the hover state is always visible regardless of the row's 
                background color.
              </p>
              <code className="text-xs bg-warning/10 px-2 py-1 rounded font-mono block">
                className="hover:!bg-primary-50 hover:!text-primary-700"
              </code>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <h4 className="font-semibold font-display">Trading-Specific Considerations</h4>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingUp className="h-5 w-5 text-success" />
                    <h5 className="font-medium font-display">Performance Data</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use color coding for gains/losses</li>
                    <li>• Right-align numerical values</li>
                    <li>• Include trend indicators</li>
                    <li>• Show percentage changes</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Financial Values</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use monospace fonts for prices</li>
                    <li>• Consistent decimal places</li>
                    <li>• Currency symbols and formatting</li>
                    <li>• Large number abbreviations (K, M, B)</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertCircle className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Real-time Updates</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Highlight recently updated rows</li>
                    <li>• Show last update timestamps</li>
                    <li>• Use subtle animations for changes</li>
                    <li>• Maintain sort order during updates</li>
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