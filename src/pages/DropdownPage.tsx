import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal
} from '@/components/ui/dropdown-menu';
import { 
  ChevronDown,
  MoreHorizontal,
  MoreVertical,
  User,
  Settings,
  LogOut,
  Plus,
  Edit,
  Trash2,
  Copy,
  CheckCircle,
  Eye,
  Download,
  Upload,
  Share,
  Mail,
  Phone,
  MessageSquare,
  Calendar,
  Clock,
  Star,
  Heart,
  Bookmark,
  Filter,
  Search,
  SortAsc,
  SortDesc,
  Grid3X3,
  List,
  BarChart3,
  PieChart,
  LineChart,
  TrendingUp,
  TrendingDown,
  DollarSign,
  CreditCard,
  Wallet,
  Shield,
  Lock,
  Key,
  Bell,
  BellOff,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Battery,
  Zap,
  Sun,
  Moon,
  Monitor,
  Smartphone,
  Tablet,
  Laptop,
  Globe,
  MapPin,
  Navigation,
  Compass,
  Camera,
  Video,
  Music,
  Image,
  FileText,
  File,
  Folder,
  Archive,
  Package,
  Truck,
  Store,
  ShoppingCart,
  ShoppingBag,
  Tag,
  Percent,
  Hash,
  AtSign,
  Link,
  ExternalLink,
  Paperclip,
  Scissors,
  PaintBucket,
  Palette,
  Brush,
  Pen,
  PenTool,
  Type,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Indent,
  Outdent,
  ListOrdered,
  Quote,
  Code,
  Terminal,
  Command,
  Option,
  Shift,
  Ctrl,
  Alt,
  Space,
  Enter,
  Backspace,
  Delete,
  Tab,
  Escape,
  Home,
  End,
  PageUp,
  PageDown,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronUp,
  ChevronRight,
  ChevronLeft,
  ChevronsUp,
  ChevronsDown,
  ChevronsLeft,
  ChevronsRight,
  CornerDownLeft,
  CornerDownRight,
  CornerUpLeft,
  CornerUpRight,
  CornerLeftDown,
  CornerLeftUp,
  CornerRightDown,
  CornerRightUp,
  Move,
  MousePointer,
  MousePointer2,
  Hand,
  Grab,
  GrabHand,
  Crosshair,
  Cursor,
  CursorArrow,
  Pointer,
  PointerOff,
  TouchpadOff,
  Touchpad,
  Mouse,
  Keyboard,
  Gamepad,
  Gamepad2,
  Joystick,
  Headphones,
  Headset,
  Mic,
  MicOff,
  Speaker,
  Speakers,
  Radio,
  Tv,
  Tv2,
  Monitor2,
  MonitorSpeaker,
  Projector,
  Presentation,
  Slideshow,
  Film,
  Clapperboard,
  PlayCircle,
  Play,
  Pause,
  Stop,
  Square,
  Circle,
  Triangle,
  Diamond,
  Hexagon,
  Octagon,
  Pentagon,
  Star as StarIcon,
  Heart as HeartIcon,
  Smile,
  Frown,
  Meh,
  Angry,
  Laugh,
  Grin,
  Wink,
  Kiss,
  ThumbsUp,
  ThumbsDown,
  Clap,
  Wave,
  Peace,
  Victory,
  CrossedFingers,
  FingersCrossed,
  HandMetal,
  CallMe,
  Muscle,
  Pray,
  Handshake,
  Hug,
  SelfieStick,
  Footprints,
  EyeOff,
  Glasses,
  Sunglasses,
  Monocle,
  Telescope,
  Microscope,
  Binoculars,
  Flashlight,
  Candle,
  Lightbulb,
  Lamp,
  LampCeiling,
  LampDesk,
  LampFloor,
  LampWall,
  Lantern,
  Torch,
  Fire,
  Flame,
  Campfire,
  Fireplace,
  Sparkles,
  Sparkle,
  Glitter,
  Rainbow,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudHail,
  Cloudy,
  PartlyCloudy,
  Sun as SunIcon,
  Sunrise,
  Sunset,
  Moon as MoonIcon,
  MoonStar,
  Stars,
  Comet,
  Meteor,
  Planet,
  Earth,
  Orbit,
  Satellite,
  Rocket,
  Airplane,
  AirplaneTakeoff,
  AirplaneLanding,
  Helicopter,
  Parachute,
  Balloon,
  Kite,
  Bird,
  Feather,
  Wing,
  Egg,
  Nest,
  Paw,
  Bone,
  Fish,
  Turtle,
  Rabbit,
  Squirrel,
  Hedgehog,
  Deer,
  Horse,
  Cow,
  Pig,
  Sheep,
  Goat,
  Dog,
  Cat,
  Hamster,
  Bear,
  Panda,
  Koala,
  Tiger,
  Lion,
  Leopard,
  Zebra,
  Giraffe,
  Elephant,
  Rhino,
  Hippo,
  Crocodile,
  Snake,
  Lizard,
  Frog,
  Octopus,
  Squid,
  Shrimp,
  Crab,
  Lobster,
  Oyster,
  Snail,
  Butterfly,
  Bug,
  Ant,
  Bee,
  Beetle,
  Cricket,
  Spider,
  Scorpion,
  Mosquito,
  Fly,
  Worm,
  Microbe,
  Virus,
  Bacteria,
  Dna,
  Fingerprint,
  Footprint,
  Lips,
  Tongue,
  Ear,
  Nose,
  Brain,
  Anatomical,
  Bone as BoneIcon,
  Skull,
  Skeleton,
  Ghost,
  Alien,
  Robot,
  Cyborg,
  Android,
  Ios,
  Apple,
  Windows,
  Linux,
  Ubuntu,
  Chrome,
  Firefox,
  Safari,
  Edge,
  Opera,
  Internet,
  Ethernet,
  Usb,
  UsbC,
  Bluetooth,
  Nfc,
  Qr,
  Barcode,
  ScanLine,
  ScanEye,
  ScanFace,
  ScanText,
  ScanQr,
  ScanBarcode,
  Radar,
  Sonar,
  Satellite as SatelliteIcon,
  Antenna,
  Signal,
  SignalHigh,
  SignalLow,
  SignalMedium,
  SignalZero,
  Rss,
  Podcast,
  Radio as RadioIcon,
  Broadcast,
  Cast,
  Airplay,
  Chromecast,
  Stream,
  Live,
  Record,
  Rec,
  Dot,
  Circle as CircleIcon,
  CircleDot,
  CircleEllipsis,
  CircleSlash,
  CircleX,
  CircleCheck,
  CirclePlus,
  CircleMinus,
  CircleArrowUp,
  CircleArrowDown,
  CircleArrowLeft,
  CircleArrowRight,
  CircleChevronUp,
  CircleChevronDown,
  CircleChevronLeft,
  CircleChevronRight,
  CirclePlay,
  CirclePause,
  CircleStop,
  CircleSkipForward,
  CircleSkipBack,
  CircleFastForward,
  CircleRewind,
  CircleShuffle,
  CircleRepeat,
  CircleRepeat1,
  CircleVolume,
  CircleVolumeX,
  CircleVolume1,
  CircleVolume2,
  CircleMic,
  CircleMicOff,
  CircleUser,
  CircleUserRound,
  CircleUsers,
  CircleHeart,
  CircleStar,
  CircleBookmark,
  CircleFlag,
  CircleAlert,
  CircleAlertTriangle,
  CircleInfo,
  CircleQuestion,
  CircleHelp,
  CircleX as CircleXIcon,
  CircleCheck as CircleCheckIcon,
  CirclePlus as CirclePlusIcon,
  CircleMinus as CircleMinusIcon,
  CircleEqual,
  CirclePercent,
  CircleDollar,
  CircleEuro,
  CirclePound,
  CircleYen,
  CircleRupee,
  CircleBitcoin,
  CircleEthereum,
  CircleLitecoin,
  CircleDogecoin,
  CircleMonero,
  CircleRipple,
  CircleCardano,
  CirclePolkadot,
  CircleChainlink,
  CircleStellar,
  CircleTether,
  CircleBinance,
  CircleCoinbase,
  CircleKraken,
  CircleBitfinex,
  CircleHuobi,
  CircleOkex,
  CircleBitmex,
  CircleBybit,
  CircleFtx,
  CircleGemini,
  CircleBitstamp,
  CircleCoincheck,
  CircleBitflyer,
  CircleZaif,
  CircleBithumb,
  CircleUpbit,
  CircleCoinone,
  CircleKorbit,
  CircleGopax,
  CircleProbit,
  CircleBitget,
  CircleGateio,
  CircleKucoin,
  CircleMexc,
  CircleAscendex,
  CircleBitmart,
  CircleBitrue,
  CircleBitpanda,
  CircleCoinmama,
  CircleCoinbase as CircleCoinbaseIcon,
  CircleKraken as CircleKrakenIcon,
  CircleBinance as CircleBinanceIcon,
  Info,
  AlertTriangle,
  AlertCircle,
  HelpCircle,
  CheckCircle2
} from 'lucide-react';
import { useState } from 'react';

export function DropdownPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [showBookmarks, setShowBookmarks] = useState(true);
  const [showReadingList, setShowReadingList] = useState(false);
  const [showPeople, setShowPeople] = useState(true);
  const [position, setPosition] = useState("bottom");

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Sample data for different dropdown types
  const userActions = [
    { label: 'Profile', icon: User, shortcut: '⌘P' },
    { label: 'Settings', icon: Settings, shortcut: '⌘,' },
    { label: 'Billing', icon: CreditCard, shortcut: null },
    { label: 'Team', icon: User, shortcut: null },
    { label: 'Subscription', icon: Star, shortcut: null },
    { label: 'Log out', icon: LogOut, shortcut: '⇧⌘Q' }
  ];

  const tradingActions = [
    { label: 'Buy Order', icon: Plus, shortcut: '⌘B', color: 'text-success' },
    { label: 'Sell Order', icon: TrendingDown, shortcut: '⌘S', color: 'text-destructive' },
    { label: 'Set Alert', icon: Bell, shortcut: '⌘A', color: 'text-warning' },
    { label: 'View Chart', icon: BarChart3, shortcut: '⌘C', color: 'text-primary' },
    { label: 'Add to Watchlist', icon: Star, shortcut: '⌘W', color: 'text-blue-600' },
    { label: 'Company Info', icon: Info, shortcut: '⌘I', color: 'text-muted-foreground' }
  ];

  const filterOptions = [
    { category: 'Account Type', options: ['Individual', 'Joint', 'IRA', 'Trust'] },
    { category: 'Asset Class', options: ['Stocks', 'Bonds', 'ETFs', 'Options', 'Crypto'] },
    { category: 'Market Cap', options: ['Large Cap', 'Mid Cap', 'Small Cap', 'Micro Cap'] },
    { category: 'Sector', options: ['Technology', 'Healthcare', 'Finance', 'Energy', 'Consumer'] }
  ];

  const portfolioSizes = [
    { label: 'Large (> $100,000)', value: 'large' },
    { label: 'Medium ($10,000 - $100,000)', value: 'medium' },
    { label: 'Small (< $10,000)', value: 'small' }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <ChevronDown className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Dropdown Menus</h1>
            <p className="text-muted-foreground font-body">Interactive dropdown components for navigation and actions</p>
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
                  <User className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">User Actions</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Profile, settings, and account management options
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Trading Actions</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Buy, sell, alerts, and trading-specific operations
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Filter className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Filters & Sorting</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Data filtering, sorting, and organization options
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <MoreHorizontal className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Context Menus</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Contextual actions and overflow menu options
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Basic Dropdown Examples */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <ChevronDown className="h-5 w-5 mr-2 text-primary" />
              Basic Dropdown Menus
            </CardTitle>
            <CardDescription className="font-body">
              Standard dropdown patterns with icons, shortcuts, and separators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* User Account Dropdown */}
              <div>
                <h4 className="font-semibold mb-4 font-display">User Account Menu</h4>
                <div className="flex items-center space-x-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>John Trader</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {userActions.map((action, index) => (
                        <div key={action.label}>
                          <DropdownMenuItem>
                            <action.icon className="mr-2 h-4 w-4" />
                            <span>{action.label}</span>
                            {action.shortcut && (
                              <DropdownMenuShortcut>{action.shortcut}</DropdownMenuShortcut>
                            )}
                          </DropdownMenuItem>
                          {index === 4 && <DropdownMenuSeparator />}
                        </div>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="mr-2 h-4 w-4" />
                        <span>Edit</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="mr-2 h-4 w-4" />
                        <span>Copy</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share className="mr-2 h-4 w-4" />
                        <span>Share</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        <span>Delete</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Trading Actions Dropdown */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Trading Actions Menu</h4>
                <div className="flex items-center space-x-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="flex items-center space-x-2">
                        <BarChart3 className="h-4 w-4" />
                        <span>AAPL Actions</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      <DropdownMenuLabel>Apple Inc. (AAPL)</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {tradingActions.map((action, index) => (
                        <div key={action.label}>
                          <DropdownMenuItem className={action.color}>
                            <action.icon className="mr-2 h-4 w-4" />
                            <span>{action.label}</span>
                            {action.shortcut && (
                              <DropdownMenuShortcut>{action.shortcut}</DropdownMenuShortcut>
                            )}
                          </DropdownMenuItem>
                          {index === 1 && <DropdownMenuSeparator />}
                          {index === 3 && <DropdownMenuSeparator />}
                        </div>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="flex items-center space-x-2">
                        <Filter className="h-4 w-4" />
                        <span>Filter Stocks</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64">
                      <DropdownMenuLabel>Filter Options</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <TrendingUp className="mr-2 h-4 w-4 text-success" />
                        <span>Gainers Only</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <TrendingDown className="mr-2 h-4 w-4 text-destructive" />
                        <span>Losers Only</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Star className="mr-2 h-4 w-4 text-warning" />
                        <span>Watchlist Only</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <DollarSign className="mr-2 h-4 w-4 text-primary" />
                        <span>High Volume</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Basic Dropdown Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">
      <User className="h-4 w-4 mr-2" />
      Account
      <ChevronDown className="h-4 w-4 ml-2" />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
      <User className="mr-2 h-4 w-4" />
      <span>Profile</span>
      <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem>
      <Settings className="mr-2 h-4 w-4" />
      <span>Settings</span>
      <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
      <LogOut className="mr-2 h-4 w-4" />
      <span>Log out</span>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Basic dropdown with icons and keyboard shortcuts</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">
      <User className="h-4 w-4 mr-2" />
      Account
      <ChevronDown className="h-4 w-4 ml-2" />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
      <User className="mr-2 h-4 w-4" />
      <span>Profile</span>
      <DropdownMenuShortcut>⌘P</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuItem>
      <Settings className="mr-2 h-4 w-4" />
      <span>Settings</span>
      <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
      <LogOut className="mr-2 h-4 w-4" />
      <span>Log out</span>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`, 'basic-dropdown')}
                    >
                      {copiedCode === 'basic-dropdown' ? (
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

      {/* Advanced Dropdown Features */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Settings className="h-5 w-5 mr-2 text-primary" />
              Advanced Dropdown Features
            </CardTitle>
            <CardDescription className="font-body">
              Checkboxes, radio groups, sub-menus, and complex interactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Checkbox Dropdown */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Checkbox Dropdown</h4>
                <div className="flex items-center space-x-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="flex items-center space-x-2">
                        <Eye className="h-4 w-4" />
                        <span>View Options</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      <DropdownMenuLabel>Panel</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuCheckboxItem
                        checked={showBookmarks}
                        onCheckedChange={setShowBookmarks}
                      >
                        Status Bar
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuCheckboxItem
                        checked={showReadingList}
                        onCheckedChange={setShowReadingList}
                        disabled
                      >
                        Activity Bar
                      </DropdownMenuCheckboxItem>
                      <DropdownMenuCheckboxItem
                        checked={showPeople}
                        onCheckedChange={setShowPeople}
                      >
                        Panel
                      </DropdownMenuCheckboxItem>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="flex items-center space-x-2">
                        <Filter className="h-4 w-4" />
                        <span>Portfolio Size</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      <DropdownMenuLabel>Portfolio Size</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
                        {portfolioSizes.map((size) => (
                          <DropdownMenuRadioItem key={size.value} value={size.value}>
                            {size.label}
                          </DropdownMenuRadioItem>
                        ))}
                      </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              {/* Sub-menu Dropdown */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Sub-menu Dropdown</h4>
                <div className="flex items-center space-x-4">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="flex items-center space-x-2">
                        <BarChart3 className="h-4 w-4" />
                        <span>Advanced Filters</span>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      <DropdownMenuLabel>Filter Options</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuGroup>
                        <DropdownMenuItem>
                          <User className="mr-2 h-4 w-4" />
                          <span>Account</span>
                        </DropdownMenuItem>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <DollarSign className="mr-2 h-4 w-4" />
                            <span>Portfolio Value</span>
                          </DropdownMenuSubTrigger>
                          <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                              <DropdownMenuCheckboxItem>
                                Large ({'>'} $100,000)
                              </DropdownMenuCheckboxItem>
                              <DropdownMenuCheckboxItem>
                                Medium ($10,000 - $100,000)
                              </DropdownMenuCheckboxItem>
                              <DropdownMenuCheckboxItem>
                                Small ({'<'} $10,000)
                              </DropdownMenuCheckboxItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuPortal>
                        </DropdownMenuSub>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <BarChart3 className="mr-2 h-4 w-4" />
                            <span>Asset Class</span>
                          </DropdownMenuSubTrigger>
                          <DropdownMenuPortal>
                            <DropdownMenuSubContent>
                              <DropdownMenuCheckboxItem>
                                Stocks
                              </DropdownMenuCheckboxItem>
                              <DropdownMenuCheckboxItem>
                                Bonds
                              </DropdownMenuCheckboxItem>
                              <DropdownMenuCheckboxItem>
                                ETFs
                              </DropdownMenuCheckboxItem>
                              <DropdownMenuCheckboxItem>
                                Options
                              </DropdownMenuCheckboxItem>
                              <DropdownMenuCheckboxItem>
                                Cryptocurrency
                              </DropdownMenuCheckboxItem>
                            </DropdownMenuSubContent>
                          </DropdownMenuPortal>
                        </DropdownMenuSub>
                      </DropdownMenuGroup>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Plus className="mr-2 h-4 w-4" />
                        <span>Add Filter</span>
                        <DropdownMenuShortcut>⌘+</DropdownMenuShortcut>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Advanced Features Implementation</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Checkbox Items</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`<DropdownMenuCheckboxItem
  checked={showBookmarks}
  onCheckedChange={setShowBookmarks}
>
  Status Bar
</DropdownMenuCheckboxItem>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Checkbox items with state management</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Radio Groups</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`<DropdownMenuRadioGroup 
  value={position} 
  onValueChange={setPosition}
>
  <DropdownMenuRadioItem value="top">
    Top
  </DropdownMenuRadioItem>
</DropdownMenuRadioGroup>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Radio button groups for single selection</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Sub-menus</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`<DropdownMenuSub>
  <DropdownMenuSubTrigger>
    <span>More Options</span>
  </DropdownMenuSubTrigger>
  <DropdownMenuPortal>
    <DropdownMenuSubContent>
      <DropdownMenuItem>
        Sub Item 1
      </DropdownMenuItem>
    </DropdownMenuSubContent>
  </DropdownMenuPortal>
</DropdownMenuSub>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Nested menu structures</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Keyboard Shortcuts</h5>
                    <code className="text-xs font-mono block mb-3">
                      {`<DropdownMenuItem>
  <span>Profile</span>
  <DropdownMenuShortcut>
    ⌘P
  </DropdownMenuShortcut>
</DropdownMenuItem>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Keyboard shortcuts for quick access</p>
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
              Real-world dropdown implementations for trading and financial applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Stock Actions Table */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Stock Actions in Data Table</h4>
                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="bg-muted/30 p-4 border-b border-border">
                    <div className="flex items-center justify-between">
                      <h5 className="font-medium font-display">Watchlist</h5>
                      <div className="flex items-center space-x-2">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Filter className="h-4 w-4 mr-2" />
                              Filter
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuLabel>Filter Stocks</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem checked>
                              Show Gainers
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>
                              Show Losers
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem checked>
                              Show Unchanged
                            </DropdownMenuCheckboxItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuSub>
                              <DropdownMenuSubTrigger>
                                <BarChart3 className="mr-2 h-4 w-4" />
                                <span>Market Cap</span>
                              </DropdownMenuSubTrigger>
                              <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                  <DropdownMenuCheckboxItem>
                                    Large Cap
                                  </DropdownMenuCheckboxItem>
                                  <DropdownMenuCheckboxItem>
                                    Mid Cap
                                  </DropdownMenuCheckboxItem>
                                  <DropdownMenuCheckboxItem>
                                    Small Cap
                                  </DropdownMenuCheckboxItem>
                                </DropdownMenuSubContent>
                              </DropdownMenuPortal>
                            </DropdownMenuSub>
                          </DropdownMenuContent>
                        </DropdownMenu>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Export
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <FileText className="mr-2 h-4 w-4" />
                              <span>Export as CSV</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="mr-2 h-4 w-4" />
                              <span>Export as PDF</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="mr-2 h-4 w-4" />
                              <span>Email Report</span>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="space-y-3">
                      {[
                        { symbol: 'AAPL', name: 'Apple Inc.', price: '$150.25', change: '+2.34%', changeColor: 'text-success' },
                        { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '$2,845.67', change: '-0.53%', changeColor: 'text-destructive' },
                        { symbol: 'MSFT', name: 'Microsoft Corp.', price: '$342.89', change: '+1.68%', changeColor: 'text-success' },
                      ].map((stock) => (
                        <div key={stock.symbol} className="flex items-center justify-between p-3 border border-border rounded-lg">
                          <div className="flex items-center space-x-4">
                            <div>
                              <div className="font-semibold font-display">{stock.symbol}</div>
                              <div className="text-sm text-muted-foreground font-body">{stock.name}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <div className="font-semibold font-display">{stock.price}</div>
                              <div className={`text-sm ${stock.changeColor}`}>{stock.change}</div>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem className="text-success">
                                  <Plus className="mr-2 h-4 w-4" />
                                  <span>Buy</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  <TrendingDown className="mr-2 h-4 w-4" />
                                  <span>Sell</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                  <Bell className="mr-2 h-4 w-4" />
                                  <span>Set Alert</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <BarChart3 className="mr-2 h-4 w-4" />
                                  <span>View Chart</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Info className="mr-2 h-4 w-4" />
                                  <span>Company Info</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  <span>Remove from Watchlist</span>
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Portfolio Management */}
              <div>
                <h4 className="font-semibold mb-4 font-display">Portfolio Management Actions</h4>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-muted/30 rounded-lg border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="font-medium font-display">Growth Portfolio</h5>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Portfolio Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            <span>View Details</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            <span>Edit Allocation</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <BarChart3 className="mr-2 h-4 w-4" />
                            <span>Performance Report</span>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuSub>
                            <DropdownMenuSubTrigger>
                              <Download className="mr-2 h-4 w-4" />
                              <span>Export</span>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                              <DropdownMenuSubContent>
                                <DropdownMenuItem>
                                  <FileText className="mr-2 h-4 w-4" />
                                  <span>Holdings Report</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <BarChart3 className="mr-2 h-4 w-4" />
                                  <span>Performance Chart</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <PieChart className="mr-2 h-4 w-4" />
                                  <span>Allocation Chart</span>
                                </DropdownMenuItem>
                              </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                          </DropdownMenuSub>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            <span>Delete Portfolio</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground font-body">Total Value</span>
                        <span className="font-semibold font-display">$125,430</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground font-body">Today's Change</span>
                        <span className="font-semibold text-success">+$2,340 (+1.9%)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 bg-muted/30 rounded-lg border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="font-medium font-display">Conservative Portfolio</h5>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Portfolio Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            <span>View Details</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            <span>Rebalance</span>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Plus className="mr-2 h-4 w-4" />
                            <span>Add Funds</span>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            <span>Download Statement</span>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground font-body">Total Value</span>
                        <span className="font-semibold font-display">$89,250</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground font-body">Today's Change</span>
                        <span className="font-semibold text-success">+$456 (+0.5%)</span>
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
              Guidelines for effective dropdown menu design and implementation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Design Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use clear, descriptive labels for menu items</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Group related actions with separators</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Include icons to improve visual recognition</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Use keyboard shortcuts for frequently used actions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Limit menu depth to 2-3 levels maximum</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Interaction Guidelines</h4>
                <ul className="space-y-2 text-sm font-body">
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Position menus to avoid screen edge overflow</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Close menus when clicking outside or pressing Escape</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Support keyboard navigation with arrow keys</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Disable items that are not currently available</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                    <span>Provide visual feedback for destructive actions</span>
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
                    <h5 className="font-medium font-display">Trading Actions</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use color coding for buy/sell actions</li>
                    <li>• Include keyboard shortcuts for speed</li>
                    <li>• Group by action type (trade, analyze, manage)</li>
                    <li>• Show current position context</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Filter className="h-5 w-5 text-primary" />
                    <h5 className="font-medium font-display">Data Filtering</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Use checkboxes for multiple selections</li>
                    <li>• Radio buttons for single choice filters</li>
                    <li>• Sub-menus for complex filter categories</li>
                    <li>• Clear filter state indicators</li>
                  </ul>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                    <h5 className="font-medium font-display">Risk Management</h5>
                  </div>
                  <ul className="text-sm font-body space-y-1">
                    <li>• Confirm destructive actions</li>
                    <li>• Show position sizes and values</li>
                    <li>• Include risk warnings for high-risk actions</li>
                    <li>• Disable actions when markets are closed</li>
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