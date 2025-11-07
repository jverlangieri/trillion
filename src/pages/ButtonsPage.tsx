import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Zap,
  Copy,
  CheckCircle,
  Eye,
  Download,
  Upload,
  Share,
  Edit,
  Trash2,
  Plus,
  Minus,
  Settings,
  User,
  Mail,
  Phone,
  Bell,
  Search,
  Filter,
  Save,
  X,
  Check,
  AlertTriangle,
  Info,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  ChevronDown,
  Play,
  Pause,
  Stop,
  SkipForward,
  Volume2,
  Heart,
  Star,
  Bookmark,
  ShoppingCart,
  CreditCard,
  Lock,
  Unlock,
  Shield,
  Target,
  TrendingUp,
  TrendingDown,
  BarChart3,
  DollarSign,
  Calendar,
  Clock,
  FileText,
  Image,
  Video,
  Music,
  Folder,
  Archive,
  Package,
  Truck,
  Store,
  Tag,
  Gift,
  Award,
  Crown,
  Flame,
  Lightbulb,
  Palette,
  Type,
  Layout,
  Layers3,
  Grid3X3,
  List,
  MoreHorizontal,
  MoreVertical,
  Maximize,
  Minimize,
  RefreshCw,
  RotateCcw,
  Home,
  Menu,
  Navigation,
  Compass,
  Map,
  MapPin,
  Globe,
  Wifi,
  Bluetooth,
  Battery,
  Smartphone,
  Monitor,
  Laptop,
  Tablet,
  Headphones,
  Camera,
  Mic,
  Speaker,
  Printer,
  Scanner,
  Keyboard,
  Mouse,
  Gamepad2,
  Joystick,
  Cpu,
  HardDrive,
  MemoryStick,
  Usb,
  Ethernet,
  Router,
  Server,
  Database,
  Cloud,
  CloudUpload,
  CloudDownload,
  Inbox,
  Send,
  Reply,
  Forward,
  Archive as ArchiveIcon,
  Trash,
  Flag,
  Bookmark as BookmarkIcon,
  Tag as TagIcon,
  Label,
  Paperclip,
  Link,
  Unlink,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List as ListIcon,
  ListOrdered,
  Quote,
  Code,
  Code2,
  Terminal,
  Command,
  Option,
  Shift,
  Control,
  Alt,
  Space,
  Enter,
  Backspace,
  Delete,
  Escape,
  Tab,
  CapsLock,
  NumLock,
  ScrollLock,
  PrintScreen,
  Insert,
  PageUp,
  PageDown,
  End as EndIcon,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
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
  MoveHorizontal,
  MoveVertical,
  MoveDiagonal,
  MoveDiagonal2,
  Expand,
  Shrink,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Focus,
  Scan,
  ScanLine,
  Crosshair,
  Locate,
  LocateFixed,
  LocateOff,
  Navigation2,
  NavigationOff,
  Radar,
  Satellite,
  Anchor,
  Plane,
  Car,
  Bike,
  Bus,
  Train,
  Truck as TruckIcon,
  Ship,
  Boat,
  Fuel,
  Gauge,
  Speedometer,
  Timer,
  Stopwatch,
  AlarmClock,
  Watch,
  Hourglass,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CalendarPlus,
  CalendarMinus,
  CalendarClock,
  CalendarHeart,
  CalendarRange,
  CalendarSearch,
  Date,
  Time,
  Sunrise,
  Sunset,
  Sun,
  Moon,
  Stars,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudDrizzle,
  CloudHail,
  Tornado,
  Wind,
  Thermometer,
  ThermometerSun,
  ThermometerSnowflake,
  Umbrella,
  UmbrellaBeach,
  Waves,
  Mountain,
  MountainSnow,
  Trees,
  TreePine,
  TreeDeciduous,
  Flower,
  Flower2,
  Leaf,
  Seedling,
  Sprout,
  Apple,
  Cherry,
  Grape,
  Orange,
  Banana,
  Carrot,
  Fish,
  Beef,
  Egg,
  Milk,
  Coffee,
  Wine,
  Beer,
  Martini,
  IceCream,
  Cake,
  Cookie,
  Pizza,
  Sandwich,
  Salad,
  Soup,
  Utensils,
  UtensilsCrossed,
  ChefHat,
  CookingPot,
  Refrigerator,
  Microwave,
  Oven,
  Toaster,
  Blender,
  Scale,
  Scissors,
  Hammer,
  Wrench,
  Screwdriver,
  Drill,
  Saw,
  Ruler,
  PaintBucket,
  Brush,
  Pen,
  Pencil,
  PenTool,
  Eraser,
  Highlighter,
  Marker,
  Crayon,
  Paintbrush,
  Palette as PaletteIcon,
  Pipette,
  Eyedropper,
  Swatch,
  Contrast,
  Brightness,
  BrightnessUp,
  BrightnessDown,
  Flashlight,
  FlashlightOff,
  Lamp,
  LampCeiling,
  LampDesk,
  LampFloor,
  LampWallDown,
  LampWallUp,
  Candle,
  Flame as FlameIcon,
  Sparkles,
  Sparkle,
  Fireworks,
  PartyPopper,
  Confetti,
  Balloon,
  Gift as GiftIcon,
  GiftCard,
  Ribbon,
  Medal,
  Trophy,
  Award as AwardIcon,
  Crown as CrownIcon,
  Gem,
  Diamond,
  Ring,
  Necklace,
  Watch as WatchIcon,
  Glasses,
  Sunglasses,
  Hat,
  Shirt,
  Pants,
  Dress,
  Shoe,
  Sock,
  Glove,
  Scarf,
  Tie,
  Briefcase,
  Handbag,
  Backpack,
  Luggage,
  Wallet,
  CreditCard as CreditCardIcon,
  Banknote,
  Coins,
  PiggyBank,
  Safe,
  Vault,
  Key,
  KeyRound,
  Lock as LockIcon,
  Unlock as UnlockIcon,
  LockKeyhole,
  UnlockKeyhole,
  Shield as ShieldIcon,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  ShieldOff,
  Security,
  Fingerprint,
  ScanFace,
  ScanEye,
  Eye as EyeIcon,
  EyeOff,
  Glasses as GlassesIcon,
  Contact,
  Users,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  UserCog,
  UserSearch,
  UsersRound,
  Baby,
  Child,
  Adult,
  Elderly,
  Male,
  Female,
  Transgender,
  Accessibility,
  Wheelchair,
  WheelchairMove,
  Cane,
  Guide,
  Dog,
  Cat,
  Bird,
  Fish as FishIcon,
  Rabbit,
  Turtle,
  Bug,
  Butterfly,
  Bee,
  Ant,
  Spider,
  Worm,
  Snail,
  Shell,
  Paw,
  Bone,
  Footprints,
  Feather,
  Egg as EggIcon,
  Nest,
  Milk as MilkIcon,
  Cheese,
  Meat,
  Drumstick,
  FishSymbol,
  Wheat,
  Corn,
  Rice,
  Bread,
  Croissant,
  Pretzel,
  Bagel,
  Donut,
  Muffin,
  Cupcake,
  Cake as CakeIcon,
  Birthday,
  Candles,
  IceCream2,
  Lollipop,
  Candy,
  Chocolate,
  Honey,
  Jam,
  Peanut,
  Almond,
  Coconut,
  Avocado,
  Broccoli,
  Cauliflower,
  Cabbage,
  Lettuce,
  Spinach,
  Kale,
  Celery,
  Asparagus,
  Artichoke,
  Eggplant,
  Zucchini,
  Cucumber,
  Pickle,
  Tomato,
  Pepper,
  Chili,
  Onion,
  Garlic,
  Ginger,
  Potato,
  SweetPotato,
  Radish,
  Turnip,
  Beet,
  Mushroom,
  Olive,
  Lemon,
  Lime,
  Grapefruit,
  Tangerine,
  Peach,
  Pear,
  Plum,
  Apricot,
  Mango,
  Pineapple,
  Coconut as CoconutIcon,
  Kiwi,
  Strawberry,
  Blueberry,
  Raspberry,
  Blackberry,
  Cranberry,
  Watermelon,
  Cantaloupe,
  Honeydew,
  Papaya,
  Passion,
  Dragon,
  Star as StarIcon,
  Pomegranate,
  Fig,
  Date as DateIcon,
  Raisin,
  Prune,
  Almond as AlmondIcon,
  Walnut,
  Pecan,
  Pistachio,
  Cashew,
  Hazelnut,
  Macadamia,
  Brazil,
  Pine,
  Sunflower,
  Pumpkin,
  Sesame,
  Poppy,
  Chia,
  Flax,
  Hemp,
  Quinoa,
  Oats,
  Barley,
  Rye,
  Buckwheat,
  Millet,
  Sorghum,
  Amaranth,
  Teff,
  Spelt,
  Kamut,
  Farro,
  Bulgur,
  Couscous,
  Polenta,
  Grits,
  Hominy,
  Masa,
  Tortilla,
  Taco,
  Burrito,
  Quesadilla,
  Enchilada,
  Tamale,
  Nacho,
  Salsa,
  Guacamole,
  Hummus,
  Tzatziki,
  Pesto,
  Marinara,
  Alfredo,
  Carbonara,
  Bolognese,
  Puttanesca,
  Arrabbiata,
  Aglio,
  Cacio,
  Amatriciana,
  Vodka,
  Primavera,
  Pesto as PestoIcon,
  Gnocchi,
  Ravioli,
  Tortellini,
  Lasagna,
  Cannelloni,
  Manicotti,
  Rigatoni,
  Penne,
  Fusilli,
  Farfalle,
  Linguine,
  Fettuccine,
  Angel,
  Capellini,
  Vermicelli,
  Spaghetti,
  Bucatini,
  Perciatelli,
  Tagliatelle,
  Pappardelle,
  Orecchiette,
  Cavatappi,
  Gemelli,
  Rotini,
  Shells,
  Elbows,
  Ziti,
  Mostaccioli,
  Radiatori,
  Wagon,
  Bowtie,
  Ditalini,
  Orzo,
  Pastina,
  Couscous as CouscousIcon,
  Bulgur as BulgurIcon,
  Quinoa as QuinoaIcon,
  Rice as RiceIcon,
  Risotto,
  Paella,
  Jambalaya,
  Gumbo,
  Etouffee,
  Crawfish,
  Shrimp,
  Crab,
  Lobster,
  Oyster,
  Clam,
  Mussel,
  Scallop,
  Squid,
  Octopus,
  Eel,
  Salmon,
  Tuna,
  Cod,
  Halibut,
  Mahi,
  Snapper,
  Grouper,
  Bass,
  Trout,
  Catfish,
  Tilapia,
  Flounder,
  Sole,
  Sardine,
  Anchovy,
  Mackerel,
  Herring,
  Caviar,
  Roe,
  Sushi,
  Sashimi,
  Tempura,
  Teriyaki,
  Yakitori,
  Ramen,
  Udon,
  Soba,
  Miso,
  Tofu,
  Edamame,
  Wasabi,
  Ginger as GingerIcon,
  Soy,
  Sake,
  Mirin,
  Dashi,
  Nori,
  Wakame,
  Kombu,
  Shiitake,
  Enoki,
  Maitake,
  Oyster as OysterIcon,
  Portobello,
  Cremini,
  ButtonMushroom,
  Chanterelle,
  Morel,
  Porcini,
  Truffle,
  Matsutake,
  Lion,
  Reishi,
  Cordyceps,
  Chaga,
  Turkey,
  Chicken,
  Duck,
  Goose,
  Quail,
  Pheasant,
  Ostrich,
  Emu,
  Beef as BeefIcon,
  Pork,
  Lamb,
  Veal,
  Venison,
  Bison,
  Elk,
  Moose,
  Rabbit as RabbitIcon,
  Goat,
  Horse,
  Kangaroo,
  Alligator,
  Frog,
  Snail as SnailIcon,
  Escargot,
  Insects,
  Cricket,
  Grasshopper,
  Locust,
  Mealworm,
  Grub,
  Larvae,
  Pupae,
  Cocoon,
  Chrysalis,
  Metamorphosis,
  Evolution,
  Adaptation,
  Selection,
  Mutation,
  Genetics,
  DNA,
  RNA,
  Protein,
  Enzyme,
  Hormone,
  Vitamin,
  Mineral,
  Nutrient,
  Calorie,
  Carbohydrate,
  Fat,
  Fiber,
  Sugar,
  Salt,
  Sodium,
  Potassium,
  Calcium,
  Iron,
  Zinc,
  Magnesium,
  Phosphorus,
  Selenium,
  Iodine,
  Copper,
  Manganese,
  Chromium,
  Molybdenum,
  Fluoride,
  Chloride,
  Sulfur,
  Boron,
  Silicon,
  Vanadium,
  Nickel,
  Tin,
  Cobalt,
  Lithium,
  Rubidium,
  Strontium,
  Barium,
  Aluminum,
  Lead,
  Mercury,
  Cadmium,
  Arsenic,
  Antimony,
  Bismuth,
  Thallium,
  Polonium,
  Astatine,
  Radon,
  Francium,
  Radium,
  Actinium,
  Thorium,
  Protactinium,
  Uranium,
  Neptunium,
  Plutonium,
  Americium,
  Curium,
  Berkelium,
  Californium,
  Einsteinium,
  Fermium,
  Mendelevium,
  Nobelium,
  Lawrencium,
  Rutherfordium,
  Dubnium,
  Seaborgium,
  Bohrium,
  Hassium,
  Meitnerium,
  Darmstadtium,
  Roentgenium,
  Copernicium,
  Nihonium,
  Flerovium,
  Moscovium,
  Livermorium,
  Tennessine,
  Oganesson
} from 'lucide-react';
import { useState } from 'react';

export function ButtonsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(label);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Button size examples
  const buttonSizes = [
    {
      name: 'Small',
      size: 'sm' as const,
      description: 'Compact buttons for tight spaces',
      className: 'h-8 px-3 text-xs',
      usage: 'Table actions, inline controls, secondary actions'
    },
    {
      name: 'Default',
      size: 'default' as const,
      description: 'Standard button size for most use cases',
      className: 'h-10 px-4 py-2',
      usage: 'Primary actions, forms, general interface'
    },
    {
      name: 'Large',
      size: 'lg' as const,
      description: 'Prominent buttons for important actions',
      className: 'h-11 px-8',
      usage: 'Hero CTAs, important forms, landing pages'
    }
  ];

  // Button variants with mTrade colors
  const buttonVariants = [
    {
      name: 'Primary',
      variant: 'default' as const,
      description: 'Main brand button using mT-Blue',
      className: 'bg-primary text-primary-foreground hover:bg-primary/90',
      usage: 'Primary CTA, main actions, submit buttons',
      color: '#106FB6'
    },
    {
      name: 'Secondary',
      variant: 'secondary' as const,
      description: 'Subtle button for secondary actions',
      className: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
      usage: 'Secondary actions, cancel buttons',
      color: '#64748B'
    },
    {
      name: 'Success',
      variant: 'default' as const,
      description: 'Success actions and confirmations',
      className: 'bg-success text-success-foreground hover:bg-success/90',
      usage: 'Confirm actions, positive outcomes',
      color: '#22C55E',
      customStyle: true
    },
    {
      name: 'Warning',
      variant: 'default' as const,
      description: 'Warning actions requiring attention',
      className: 'bg-warning text-warning-foreground hover:bg-warning/90',
      usage: 'Caution actions, pending states',
      color: '#F59E0B',
      customStyle: true
    },
    {
      name: 'Danger',
      variant: 'destructive' as const,
      description: 'Destructive actions and errors',
      className: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
      usage: 'Delete actions, error states',
      color: '#EF4444'
    },
    {
      name: 'Info',
      variant: 'default' as const,
      description: 'Informational actions',
      className: 'bg-accent text-accent-foreground hover:bg-accent/90',
      usage: 'Information actions, help buttons',
      color: '#00BFFF',
      customStyle: true
    },
    {
      name: 'Outline',
      variant: 'outline' as const,
      description: 'Outlined button for secondary emphasis',
      className: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      usage: 'Secondary actions, cancel buttons',
      color: 'transparent'
    },
    {
      name: 'Ghost',
      variant: 'ghost' as const,
      description: 'Minimal button with no background',
      className: 'hover:bg-accent hover:text-accent-foreground',
      usage: 'Subtle actions, icon buttons',
      color: 'transparent'
    },
    {
      name: 'Link',
      variant: 'link' as const,
      description: 'Text-only button styled as a link',
      className: 'text-primary underline-offset-4 hover:underline',
      usage: 'Navigation, inline links',
      color: 'transparent'
    }
  ];

  // Button states
  const buttonStates = [
    { name: 'Default', disabled: false, loading: false },
    { name: 'Hover', disabled: false, loading: false, hover: true },
    { name: 'Active', disabled: false, loading: false, active: true },
    { name: 'Disabled', disabled: true, loading: false },
    { name: 'Loading', disabled: false, loading: true }
  ];

  // Button group examples
  const buttonGroups = [
    {
      name: 'Segmented Control',
      description: 'Connected buttons for related actions',
      buttons: ['Left', 'Middle', 'Right'],
      type: 'segmented'
    },
    {
      name: 'Action Group',
      description: 'Related actions grouped together',
      buttons: [
        { label: 'Edit', icon: Edit },
        { label: 'Share', icon: Share },
        { label: 'Delete', icon: Trash2 }
      ],
      type: 'actions'
    },
    {
      name: 'Toggle Group',
      description: 'Mutually exclusive options',
      buttons: [
        { label: 'Bold', icon: Bold },
        { label: 'Italic', icon: Italic },
        { label: 'Underline', icon: Underline }
      ],
      type: 'toggle'
    }
  ];

  // Trading-specific button examples
  const tradingButtons = [
    {
      category: 'Trading Actions',
      buttons: [
        { label: 'Buy Order', variant: 'default', icon: TrendingUp, color: 'success' },
        { label: 'Sell Order', variant: 'destructive', icon: TrendingDown },
        { label: 'Set Alert', variant: 'outline', icon: Bell },
        { label: 'Add to Watchlist', variant: 'ghost', icon: Star }
      ]
    },
    {
      category: 'Portfolio Actions',
      buttons: [
        { label: 'View Portfolio', variant: 'default', icon: BarChart3 },
        { label: 'Rebalance', variant: 'outline', icon: Target },
        { label: 'Export Data', variant: 'secondary', icon: Download },
        { label: 'Settings', variant: 'ghost', icon: Settings }
      ]
    },
    {
      category: 'Account Actions',
      buttons: [
        { label: 'Deposit Funds', variant: 'default', icon: Plus, color: 'success' },
        { label: 'Withdraw', variant: 'outline', icon: Minus },
        { label: 'Transfer', variant: 'secondary', icon: ArrowRight },
        { label: 'Account Info', variant: 'ghost', icon: User }
      ]
    }
  ];

  const ButtonExample = ({ variant, size, disabled, loading, customStyle, color }: any) => {
    const buttonProps: any = {
      variant: customStyle ? 'default' : variant,
      size,
      disabled,
      className: customStyle ? `${variant.className}` : undefined
    };

    if (customStyle && color) {
      buttonProps.style = {
        backgroundColor: color,
        color: 'white',
        border: 'none'
      };
    }

    return (
      <Button {...buttonProps}>
        {loading && <RefreshCw className="mr-2 h-4 w-4 animate-spin" />}
        Button Text
      </Button>
    );
  };

  const ButtonGroup = ({ group }: { group: any }) => {
    if (group.type === 'segmented') {
      return (
        <div className="inline-flex rounded-md shadow-sm" role="group">
          {group.buttons.map((button: string, index: number) => (
            <Button
              key={button}
              variant="outline"
              className={`
                ${index === 0 ? 'rounded-r-none' : ''}
                ${index === group.buttons.length - 1 ? 'rounded-l-none' : ''}
                ${index > 0 && index < group.buttons.length - 1 ? 'rounded-none border-l-0 border-r-0' : ''}
                ${index > 0 ? 'border-l-0' : ''}
              `}
            >
              {button}
            </Button>
          ))}
        </div>
      );
    }

    if (group.type === 'actions') {
      return (
        <div className="inline-flex space-x-2">
          {group.buttons.map((button: any) => {
            const IconComponent = button.icon;
            return (
              <Button key={button.label} variant="outline" size="sm">
                <IconComponent className="h-4 w-4 mr-2" />
                {button.label}
              </Button>
            );
          })}
        </div>
      );
    }

    if (group.type === 'toggle') {
      return (
        <div className="inline-flex rounded-md shadow-sm" role="group">
          {group.buttons.map((button: any, index: number) => {
            const IconComponent = button.icon;
            return (
              <Button
                key={button.label}
                variant="outline"
                size="sm"
                className={`
                  ${index === 0 ? 'rounded-r-none' : ''}
                  ${index === group.buttons.length - 1 ? 'rounded-l-none' : ''}
                  ${index > 0 && index < group.buttons.length - 1 ? 'rounded-none border-l-0 border-r-0' : ''}
                  ${index > 0 ? 'border-l-0' : ''}
                `}
              >
                <IconComponent className="h-4 w-4" />
              </Button>
            );
          })}
        </div>
      );
    }

    return null;
  };

  const TradingButtonExample = ({ button }: { button: any }) => {
    const IconComponent = button.icon;
    const buttonProps: any = {
      variant: button.variant,
      className: button.color === 'success' ? 'bg-success text-success-foreground hover:bg-success/90' : undefined
    };

    return (
      <Button {...buttonProps}>
        <IconComponent className="h-4 w-4 mr-2" />
        {button.label}
      </Button>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Zap className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold font-display">Buttons</h1>
            <p className="text-muted-foreground font-body">Interactive elements for user actions and navigation</p>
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
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Variants</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Multiple button styles for different contexts and emphasis levels
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Sizes</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Small, default, and large sizes to fit different interface needs
                </p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-3">
                  <Grid3X3 className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold font-display mb-2">Groups</h3>
                <p className="text-sm text-muted-foreground font-body">
                  Connected button groups for related actions and controls
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Button Sizes */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Target className="h-5 w-5 mr-2 text-primary" />
              Button Sizes
            </CardTitle>
            <CardDescription className="font-body">
              Three button sizes for different interface contexts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {buttonSizes.map((size) => (
                  <div key={size.name} className="text-center space-y-4">
                    <div>
                      <h4 className="font-semibold font-display mb-2">{size.name}</h4>
                      <p className="text-sm text-muted-foreground font-body mb-4">{size.description}</p>
                    </div>
                    <div className="flex justify-center">
                      <Button size={size.size}>
                        {size.name} Button
                      </Button>
                    </div>
                    <div className="text-xs text-muted-foreground font-body">
                      <p><strong>Usage:</strong> {size.usage}</p>
                      <code className="bg-muted px-2 py-1 rounded mt-2 inline-block">{size.className}</code>
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Size Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`<Button size="sm">Small Button</Button>
<Button size="default">Default Button</Button>
<Button size="lg">Large Button</Button>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Button size variants</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`<Button size="sm">Small Button</Button>
<Button size="default">Default Button</Button>
<Button size="lg">Large Button</Button>`, 'button-sizes')}
                    >
                      {copiedCode === 'button-sizes' ? (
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

      {/* Button Variants */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Palette className="h-5 w-5 mr-2 text-primary" />
              Button Variants
            </CardTitle>
            <CardDescription className="font-body">
              Different button styles using mTrade semantic colors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {buttonVariants.map((variant) => (
                  <div key={variant.name} className="space-y-4">
                    <div>
                      <h4 className="font-semibold font-display mb-2">{variant.name}</h4>
                      <p className="text-sm text-muted-foreground font-body mb-4">{variant.description}</p>
                    </div>
                    <div className="flex justify-center">
                      {variant.customStyle ? (
                        <Button 
                          style={{ 
                            backgroundColor: variant.color, 
                            color: 'white',
                            border: 'none'
                          }}
                          className="hover:opacity-90"
                        >
                          {variant.name}
                        </Button>
                      ) : (
                        <Button variant={variant.variant}>
                          {variant.name}
                        </Button>
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground font-body">
                      <p><strong>Usage:</strong> {variant.usage}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <div 
                          className="w-4 h-4 rounded border border-border" 
                          style={{ backgroundColor: variant.color }}
                        />
                        <code className="bg-muted px-2 py-1 rounded">{variant.color}</code>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Variant Implementation</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Standard Variants</h5>
                    <code className="text-sm font-mono block mb-3">
                      {`<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Danger</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Built-in shadcn/ui variants</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Custom Semantic Colors</h5>
                    <code className="text-sm font-mono block mb-3">
                      {`<Button className="bg-success text-success-foreground hover:bg-success/90">
  Success
</Button>
<Button className="bg-warning text-warning-foreground hover:bg-warning/90">
  Warning
</Button>
<Button className="bg-accent text-accent-foreground hover:bg-accent/90">
  Info
</Button>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Custom semantic color buttons</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Button States */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Eye className="h-5 w-5 mr-2 text-primary" />
              Button States
            </CardTitle>
            <CardDescription className="font-body">
              Different interactive states for user feedback
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="grid md:grid-cols-5 gap-4">
                {buttonStates.map((state) => (
                  <div key={state.name} className="text-center space-y-3">
                    <h5 className="font-medium font-display">{state.name}</h5>
                    <div className="flex justify-center">
                      <Button 
                        disabled={state.disabled}
                        className={state.hover ? 'hover:bg-primary/90' : state.active ? 'bg-primary/90' : ''}
                      >
                        {state.loading && <RefreshCw className="mr-2 h-4 w-4 animate-spin" />}
                        Button
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground font-body">
                      {state.name === 'Default' && 'Normal interactive state'}
                      {state.name === 'Hover' && 'Mouse over state'}
                      {state.name === 'Active' && 'Pressed/clicked state'}
                      {state.name === 'Disabled' && 'Non-interactive state'}
                      {state.name === 'Loading' && 'Processing state'}
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">State Implementation</h4>
                <div className="p-4 bg-muted/30 rounded-lg">
                  <code className="text-sm font-mono block mb-4">
                    {`// Disabled state
<Button disabled>Disabled Button</Button>

// Loading state
<Button disabled>
  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
  Loading...
</Button>

// Custom hover/active states
<Button className="hover:bg-primary/90 active:bg-primary/95">
  Custom States
</Button>`}
                  </code>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground font-body">Button state implementations</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(`// Disabled state
<Button disabled>Disabled Button</Button>

// Loading state
<Button disabled>
  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
  Loading...
</Button>

// Custom hover/active states
<Button className="hover:bg-primary/90 active:bg-primary/95">
  Custom States
</Button>`, 'button-states')}
                    >
                      {copiedCode === 'button-states' ? (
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

      {/* Button Groups */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Grid3X3 className="h-5 w-5 mr-2 text-primary" />
              Button Groups
            </CardTitle>
            <CardDescription className="font-body">
              Connected button groups for related actions and controls
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="space-y-6">
                {buttonGroups.map((group) => (
                  <div key={group.name} className="space-y-4">
                    <div>
                      <h4 className="font-semibold font-display mb-2">{group.name}</h4>
                      <p className="text-sm text-muted-foreground font-body mb-4">{group.description}</p>
                    </div>
                    <div className="flex justify-center">
                      <ButtonGroup group={group} />
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Button Group Implementation</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Segmented Control</h5>
                    <code className="text-sm font-mono block mb-3">
                      {`<div className="inline-flex rounded-md shadow-sm" role="group">
  <Button variant="outline" className="rounded-r-none">
    Left
  </Button>
  <Button variant="outline" className="rounded-none border-l-0">
    Middle
  </Button>
  <Button variant="outline" className="rounded-l-none border-l-0">
    Right
  </Button>
</div>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Connected buttons with shared borders</p>
                  </div>
                  
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h5 className="font-medium mb-2 font-display">Action Group</h5>
                    <code className="text-sm font-mono block mb-3">
                      {`<div className="inline-flex space-x-2">
  <Button variant="outline" size="sm">
    <Edit className="h-4 w-4 mr-2" />
    Edit
  </Button>
  <Button variant="outline" size="sm">
    <Share className="h-4 w-4 mr-2" />
    Share
  </Button>
  <Button variant="outline" size="sm">
    <Trash2 className="h-4 w-4 mr-2" />
    Delete
  </Button>
</div>`}
                    </code>
                    <p className="text-xs text-muted-foreground font-body">Spaced buttons with icons</p>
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
              <BarChart3 className="h-5 w-5 mr-2 text-primary" />
              Trading Context Examples
            </CardTitle>
            <CardDescription className="font-body">
              Button implementations for financial and trading applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {tradingButtons.map((category) => (
                <div key={category.category} className="space-y-4">
                  <h4 className="font-semibold font-display">{category.category}</h4>
                  <div className="flex flex-wrap gap-3">
                    {category.buttons.map((button) => (
                      <TradingButtonExample key={button.label} button={button} />
                    ))}
                  </div>
                </div>
              ))}

              <Separator />

              <div className="space-y-4">
                <h4 className="font-semibold font-display">Trading Interface Example</h4>
                <div className="p-6 bg-muted/30 rounded-lg border border-border">
                  <div className="space-y-6">
                    {/* Stock Card with Actions */}
                    <div className="bg-background border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h5 className="text-lg font-semibold font-display">AAPL</h5>
                          <p className="text-sm text-muted-foreground font-body">Apple Inc.</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold font-display">$150.25</p>
                          <p className="text-sm text-success">+2.34 (+1.58%)</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button className="bg-success text-success-foreground hover:bg-success/90">
                          <TrendingUp className="h-4 w-4 mr-2" />
                          Buy
                        </Button>
                        <Button variant="destructive">
                          <TrendingDown className="h-4 w-4 mr-2" />
                          Sell
                        </Button>
                        <Button variant="outline">
                          <Bell className="h-4 w-4 mr-2" />
                          Set Alert
                        </Button>
                        <Button variant="ghost">
                          <Star className="h-4 w-4 mr-2" />
                          Watch
                        </Button>
                      </div>
                    </div>

                    {/* Portfolio Actions */}
                    <div className="bg-background border border-border rounded-lg p-4">
                      <h5 className="font-semibold font-display mb-4">Portfolio Actions</h5>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <Button className="w-full bg-success text-success-foreground hover:bg-success/90">
                            <Plus className="h-4 w-4 mr-2" />
                            Deposit Funds
                          </Button>
                          <Button variant="outline" className="w-full">
                            <Minus className="h-4 w-4 mr-2" />
                            Withdraw
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <Button variant="secondary" className="w-full">
                            <Download className="h-4 w-4 mr-2" />
                            Export Data
                          </Button>
                          <Button variant="ghost" className="w-full">
                            <Settings className="h-4 w-4 mr-2" />
                            Settings
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions Toolbar */}
                    <div className="bg-background border border-border rounded-lg p-4">
                      <h5 className="font-semibold font-display mb-4">Quick Actions</h5>
                      <div className="inline-flex rounded-md shadow-sm" role="group">
                        <Button variant="outline" className="rounded-r-none">
                          <BarChart3 className="h-4 w-4 mr-2" />
                          Charts
                        </Button>
                        <Button variant="outline" className="rounded-none border-l-0">
                          <FileText className="h-4 w-4 mr-2" />
                          Reports
                        </Button>
                        <Button variant="outline" className="rounded-none border-l-0">
                          <User className="h-4 w-4 mr-2" />
                          Account
                        </Button>
                        <Button variant="outline" className="rounded-l-none border-l-0">
                          <Settings className="h-4 w-4 mr-2" />
                          Settings
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Usage Guidelines */}
      <section>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center font-display">
              <Info className="h-5 w-5 mr-2 text-primary" />
              Usage Guidelines
            </CardTitle>
            <CardDescription className="font-body">
              Best practices for button usage in mTrade applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {/* Primary Button Guidelines */}
              <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-lg">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <h4 className="font-semibold font-display text-primary">Primary Buttons</h4>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-body">
                    <strong>Use 99% of the time.</strong> Primary should be used once per page, modal, etc. and on the Primary Call to Action (CTA).
                  </p>
                  <div className="flex items-center space-x-4">
                    <Button>Submit Order</Button>
                    <span className="text-xs text-muted-foreground font-body">✓ Main action on the page</span>
                  </div>
                </div>
              </div>

              {/* Contextual Button Guidelines */}
              <div className="p-6 bg-success/5 border border-success/20 rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-success/10 rounded-lg">
                    <CheckCircle className="h-5 w-5 text-success" />
                  </div>
                  <h4 className="font-semibold font-display text-success">Contextual Buttons</h4>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-body">
                    <strong>Use only when primary CTA needs extra emphasis.</strong> Like confirming an add action, or using in a confirmation alert. Or confirming a delete, etc.
                  </p>
                  <div className="flex items-center space-x-4">
                    <Button className="bg-success text-success-foreground hover:bg-success/90">
                      Confirm Purchase
                    </Button>
                    <Button variant="destructive">
                      Confirm Delete
                    </Button>
                    <span className="text-xs text-muted-foreground font-body">✓ Confirmation actions</span>
                  </div>
                </div>
              </div>

              {/* Other Contextual Guidelines */}
              <div className="p-6 bg-warning/5 border border-warning/20 rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-warning/10 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-warning" />
                  </div>
                  <h4 className="font-semibold font-display text-warning-foreground">Other Contextual</h4>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-body">
                    <strong>Use only in conjunction with an alert message/box</strong> and relative to its message type: Warning, Info, Success, Danger, etc.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button className="bg-warning text-warning-foreground hover:bg-warning/90">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Warning Action
                    </Button>
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                      <Info className="h-4 w-4 mr-2" />
                      Info Action
                    </Button>
                    <span className="text-xs text-muted-foreground font-body">✓ Match alert context</span>
                  </div>
                </div>
              </div>

              {/* Outline/Light Button Guidelines */}
              <div className="p-6 bg-muted/30 border border-border rounded-lg">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-lg">
                    <Eye className="h-5 w-5 text-foreground" />
                  </div>
                  <h4 className="font-semibold font-display">Outline or Light Buttons</h4>
                </div>
                <div className="space-y-3">
                  <p className="text-sm font-body">
                    <strong>Only use Outline Buttons or Light Buttons on dark background colors</strong> or with related alert messages/boxes.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline">
                      Secondary Action
                    </Button>
                    <Button variant="ghost">
                      Subtle Action
                    </Button>
                    <span className="text-xs text-muted-foreground font-body">✓ Secondary actions</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Best Practices Grid */}
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Do's</h4>
                  <ul className="space-y-2 text-sm font-body">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span>Use one primary button per page or modal</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span>Use semantic colors for contextual actions</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span>Include icons for better recognition</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span>Use loading states for async actions</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span>Group related actions together</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold font-display">Don'ts</h4>
                  <ul className="space-y-2 text-sm font-body">
                    <li className="flex items-start space-x-2">
                      <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <span>Don't use multiple primary buttons on one page</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <span>Don't use destructive colors for non-destructive actions</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <span>Don't make buttons too small for touch targets</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <span>Don't use vague labels like "Click here"</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <X className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
                      <span>Don't forget disabled states for unavailable actions</span>
                    </li>
                  </ul>
                </div>
              </div>

              <Separator />

              {/* Trading-Specific Guidelines */}
              <div className="space-y-4">
                <h4 className="font-semibold font-display">Trading-Specific Considerations</h4>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <TrendingUp className="h-5 w-5 text-success" />
                      <h5 className="font-medium font-display">Buy Actions</h5>
                    </div>
                    <ul className="text-sm font-body space-y-1">
                      <li>• Use success/green colors</li>
                      <li>• Include upward trend icons</li>
                      <li>• Clear, confident language</li>
                      <li>• Prominent placement</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <TrendingDown className="h-5 w-5 text-destructive" />
                      <h5 className="font-medium font-display">Sell Actions</h5>
                    </div>
                    <ul className="text-sm font-body space-y-1">
                      <li>• Use destructive/red colors</li>
                      <li>• Include downward trend icons</li>
                      <li>• Require confirmation for large amounts</li>
                      <li>• Show potential losses clearly</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-3">
                      <BarChart3 className="h-5 w-5 text-primary" />
                      <h5 className="font-medium font-display">Analysis Actions</h5>
                    </div>
                    <ul className="text-sm font-body space-y-1">
                      <li>• Use primary brand colors</li>
                      <li>• Include chart/data icons</li>
                      <li>• Secondary to trading actions</li>
                      <li>• Group with related tools</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}