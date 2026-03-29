# NOWEN - Nebula Portal

> A minimalist personal navigation hub combining bookmark management and system monitoring, featuring deep space aesthetics and glassmorphism design, supporting day/night dual modes with complete real-time hardware monitoring capabilities

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)
![React](https://img.shields.io/badge/React-18.3-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178c6)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)
![Docker Hub](https://img.shields.io/badge/Docker%20Hub-cropflre%2Fnowen-blue)
![ARM64](https://img.shields.io/badge/ARM64-Supported-orange)

## Documentation

| Language    | Document                                 |
| ----------- | ---------------------------------------- |
| 🇨🇳 简体中文 | [README.md](./README.md)                 |
| 🇬🇧 English  | [README_EN.md](./README_EN.md) (Current) |

---

## Screenshots

### ☀️ Light Mode

<table>
  <tr>
    <td align="center" colspan="2"><b>Desktop Homepage - System Monitor Dashboard</b></td>
  </tr>
  <tr>
    <td colspan="2"><img src="https://github.com/cropflre/NOWEN/raw/main/public/screenshots/light-desktop-monitor.png" alt="Light Mode - System Monitor" width="800"></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><b>Bookmark Categories & Sidebar</b></td>
    <td align="center"><b>Mobile Homepage</b></td>
  </tr>
  <tr>
    <td><img src="https://github.com/cropflre/NOWEN/raw/main/public/screenshots/light-desktop-bookmarks.png" alt="Light Mode - Bookmarks" width="500"></td>
    <td><img src="https://github.com/cropflre/NOWEN/raw/main/public/screenshots/light-mobile.png" alt="Light Mode - Mobile" width="250"></td>
  </tr>
</table>

### 🌙 Dark Mode

<table>
  <tr>
    <td align="center"><b>Desktop Homepage - Deep Space Aesthetics</b></td>
    <td align="center"><b>Mobile Homepage</b></td>
  </tr>
  <tr>
    <td><img src="https://github.com/cropflre/NOWEN/raw/main/public/screenshots/dark-desktop-monitor.png" alt="Dark Mode - Desktop" width="500"></td>
    <td><img src="https://github.com/cropflre/NOWEN/raw/main/public/screenshots/dark-mobile.png" alt="Dark Mode - Mobile" width="250"></td>
  </tr>
</table>

### 🎛️ Feature Highlights

| Feature                  | Description                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| **Weather & Lunar**      | Real-time weather 19°C · Cloudy · 75% humidity · 5.5m/s wind · Lunar date · Solar terms    |
| **Sidebar Navigation**    | Quick category navigation (Dev/Tools/Design/Reading/Media) · Smart highlighting            |
| **Category Editing**      | Hover to show edit button ✏️ · Edit directly without backend                              |
| **Quick Add Category**   | Create category while adding bookmark · 10 preset colors · Real-time refresh               |
| **System Monitoring**     | Engine Room (CPU 57%/RAM 89%/Disk) · Hardware ID · Vital Signs (28°C) · Network · Services · S/M/L size switching |
| **Dock Status Bar**       | SYSTEM ONLINE · CPU/MEM/Temp/Network speed · Freely draggable · Position memory            |
| **Mobile Floating Dock**  | Freely draggable energy orb · Petal-style expand menu · Bottom status bar · Haptic feedback · Position persistence |
| **Network Switching**     | Dual URLs per bookmark (Internal/External) · Auto network detection · Smart URL switching |
| **Footer Filing Info**    | Configure footer text in settings · HTML rendering support · Homepage bottom display        |
| **Wallpaper**             | Custom background wallpaper · Upload/Drag/URL/Picsum/Bing · Adjustable blur and overlay · Beam effects layered |
| **Data Management**       | Import/Export JSON · Factory reset · Auto redirect to home after import                   |
| **Cloud Backup**          | WebDAV cloud backup (Nutstore/Synology/UGREEN/Alist) · Auto scheduled backup · Local JSON download/restore · Raw DB file download/upload · Keep up to 30 backups |
| **System Logs**           | Operation logging · Filter by level/type · One-click clear logs                           |
| **ARM64 Support**         | Multi-arch Docker images · RK3588/RK3576/RK3566 SBCs · Apple Silicon · One-click build script |

---

## Table of Contents

- [Screenshots](#-screenshots)
- [Features](#-features)
- [Theme System](#-theme-system)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
  - [Windows Local](#option-1-windows-local-installation)
  - [Docker](#option-2-docker-installation)
  - [Synology NAS](#option-3-synology-nas-installation)
  - [UGREEN NAS](#option-4-ugreennas-installation)
  - [fnOS](#option-5-fnos-installation)
  - [QNAP](#option-6-qnap-nas-installation)
  - [ZSpace](#option-7-zspace-nas-installation)
  - [ARM64 SBC](#option-8-arm64-development-board-installation-rk3588rk3576rk3566-etc)
- [API Reference](#-api-reference)
- [Keyboard Shortcuts](#️-keyboard-shortcuts)
- [FAQ](#-faq)
- [Changelog](#-changelog)
- [License](#-license)

---

## Features

### Homepage

- **Dynamic Clock**: Real-time display (精确到秒), smart greetings (Good morning/afternoon/evening)
- **Weather Display**: Real-time weather info, temperature, weather icons (based on Open-Meteo API)
- **Lunar Calendar**: Lunar date, solar terms, traditional festivals
- **Quote Display**: Random quote carousel, system default quotes and custom quotes
- **Aurora Background**: Immersive deep space visual effects
- **Shooting Star Effects**: Random meteor animations, sci-fi atmosphere
- **System Monitor Dashboard**: Real-time CPU, memory, disk, network, process info
- **Lite Mode**: Disable animations and effects, reduce CPU/GPU usage, suitable for low-end devices
- **Wallpaper Background**: Custom page background, upload/drag/URL/Picsum/Bing, adjustable blur and overlay

### System Monitoring

- **Engine Room (System Monitor Card)**: CPU usage, memory usage, disk space, uptime
- **Hardware ID Card**: CPU model, motherboard info, firmware version, memory size, storage, GPU, OS
- **Vital Signs Card**: CPU/memory real-time gauge, temperature monitoring, LIVE status indicator
- **Network Telemetry Card**: Download/upload speed, traffic chart, IP address, connection status
- **Process Matrix Card**: Docker container status, uptime timer, service health monitoring
- **Dock Mini Monitor**: Desktop bottom SYSTEM ONLINE status bar, real-time CPU/MEM/Temp/Network
- **Ticker Status Bar**: Mobile bottom scrolling status bar, integrated with draggable energy orb
- **Three Monitor Modes**: Mini capsule / Status bar / Full dashboard, mode persistence
- **Widget Size Presets S/M/L**: Mini summary / Default / Full expand one-click switch
- **Widget Visibility Control**: Backend can control each monitor component independently
- **Menu Visibility Control**: Backend can control language and theme toggle visibility

### Spotlight Search

- **Hotkey Activation**: `⌘/Ctrl + K` global call
- **Multi-Engine Support**: Google, Bing, Baidu, DuckDuckGo one-click switch
- **Bookmark Search**: Quick search through bookmarks
- **Quick Add**: Add new bookmark directly from search box

### Bookmark Management

- **Smart Metadata Fetch**: Auto-get website title, description, favicon, OG image
- **Category Management**: Custom category name, icon and color
- **Frontend Category Editing**: Edit/create/delete categories directly on homepage
- **Quick Add Category**: Create new category when adding bookmark, 10 preset colors
- **Quick Navigation Sidebar**: Auto-show category navigation, smart highlight current category
- **Pin Feature**: Pin frequently used bookmarks (Bento Grid asymmetric layout)
- **Drag & Drop Sort**: Smooth sorting with @dnd-kit
- **Context Menu**: Login to support quick actions (edit/delete/pin)
- **Custom Icons**: Three icon modes (preset, custom upload, URL remote image)
- **Virtual Scrolling**: Auto-enable when >50 bookmarks, optimize large data rendering
- **Internal/External URL Switching**: Support dual URLs per bookmark, auto-detect network environment

### Admin Panel

| Module            | Features                                                              |
| ----------------- | --------------------------------------------------------------------- |
| **Bookmark Mgmt** | CRUD, batch operations, category filter, pagination                    |
| **Category Mgmt** | Custom name, icon picker, color picker, drag & drop reorder           |
| **Icon Mgmt**     | Upload custom icons, preview, delete                                  |
| **Quote Mgmt**    | Custom quotes, system default toggle                                  |
| **Site Settings** | Custom site name & icon, lite mode, weather/lunar toggle, menu visibility, footer text |
| **Theme Settings**| 8 preset themes, light/dark mode, auto switch, circle expand animation |
| **Widget Settings** | Control monitor visibility, Beam toggle, Widget size S/M/L presets |
| **Wallpaper**     | Custom background, source selection, blur & overlay adjustment         |
| **Security**      | Password change, strength indicator, force change on first login, username change |
| **Data Mgmt**     | Import/Export JSON, factory reset                                     |
| **System Logs**   | API request log, operation log, filter by level/type, one-click clear |
| **Cloud Backup**  | WebDAV backup (Nutstore/Synology/UGREEN/Alist), auto scheduled, local JSON, raw DB |

### Visual Design

- **Glass Containers**: `backdrop-blur` + transparent border modern glassmorphism
- **Border Beam**: Light-tracing border animation (toggleable)
- **3D Cards**: Mouse-tracking 3D perspective effect
- **Spotlight Cards**: Card hover light effect
- **Toast Notifications**: Physics bounce animation
- **Theme Transition**: Circle expand animation
- **Light/Dark Mode**: Full dual-theme system, Dock quick toggle
- **Mobile Responsive**: Draggable energy orb, petal expand menu, bottom status bar, single-column Bento
- **Desktop Optimized**: Floating Dock (draggable + position memory), mini monitor, magnetic enlarge effect, sidebar
- **Lite Mode**: Disable all animations, reduce resource usage

---

## Theme System

**8 meticulously designed theme color schemes**, each with 20+ CSS variables:

### Dark Themes

| Theme                  | Description           |
| ---------------------- | ---------------------|
| 🌌 **Nebula Night**   | Default, purple-cyan gradient |
| 🔮 **Aurora Phantom**  | Aurora colors, mysterious dream |
| 🌊 **Deep Ocean**     | Deep blue, serene depth |
| 🌲 **Dark Forest**    | Dark green, natural calm |

### Light Themes

| Theme                    | Description           |
| ------------------------ | ---------------------|
| ☀️ **Daylight**         | Bright, professional clean |
| 🌅 **Sunrise**          | Warm orange, energetic |
| 🌸 **Sakura**           | Pink, romantic elegant |
| 🍃 **Mint**             | Mint green, fresh natural |

### Smart Switching

- **Manual**: Select from settings
- **Follow System**: Auto-adapt to system dark mode preference
- **Auto Mode**: Auto switch by time (6:00-18:00 light, else dark)
- **Visibility Control**: Theme toggle can be hidden via backend

---

## Tech Stack

### Frontend

| Technology                   | Version  | Purpose          |
| ---------------------------- | -------- | ----------------|
| **React**                   | 18.3.1  | UI Framework    |
| **TypeScript**              | 5.6.2   | Type Safety     |
| **Vite**                    | 6.0.3   | Build Tool      |
| **Tailwind CSS**            | 3.4.16  | Atomic CSS      |
| **Framer Motion**           | 11.15   | Animation       |
| **@dnd-kit**                | 6.3     | Drag & Drop     |
| **@tanstack/react-virtual** | 3.13    | Virtual Scroll  |
| **Lucide Icons**            | 0.468   | Icon Library    |
| **SWR**                     | 2.4     | Data Fetch      |
| **lunar-javascript**         | 1.7     | Lunar Calendar  |

### Backend

| Technology           | Version  | Purpose                    |
| -------------------- | -------- | --------------------------|
| **Express**          | 4.21.2  | Web Framework             |
| **sql.js**           | 1.11.0  | SQLite (WebAssembly)      |
| **systeminformation**| 5.23.5  | Hardware Info             |
| **Cheerio**          | 1.0.0   | HTML Parsing              |
| **bcryptjs**         | 3.0.3   | Password Hashing          |
| **webdav**           | 5.8.0   | WebDAV Backup Client     |
| **node-cron**        | 3.0.3   | Scheduled Backup          |
| **tsx**              | 4.19.2  | TypeScript Runtime        |

### Deployment

| Technology        | Purpose                           |
| ----------------- | ----------------------------------|
| **Docker**        | Containerization (amd64 + arm64)  |
| **Docker Compose**| Orchestration                     |
| **GitHub Actions**| CI/CD Auto Build                  |
| **Nginx**         | Reverse Proxy                     |

---

## Project Structure

```
NOWEN/
├── src/                              # Frontend Source
│   ├── components/
│   │   ├── ui/                       # UI Components
│   │   │   ├── 3d-card.tsx           # 3D Card Effect
│   │   │   ├── aurora-background.tsx  # Aurora Background
│   │   │   ├── bento-grid.tsx        # Bento Grid Layout
│   │   │   ├── floating-dock.tsx     # Desktop Floating Dock
│   │   │   ├── mobile-floating-dock.tsx # Mobile Floating Dock
│   │   │   ├── spotlight-card.tsx    # Spotlight Card
│   │   │   ├── spotlight-search.tsx  # Spotlight Search
│   │   │   ├── effects.tsx           # Meteor/Star Effects
│   │   │   ├── advanced-effects.tsx  # Border Beam
│   │   │   ├── typewriter.tsx        # Typewriter Effect
│   │   │   └── scroll-to-top.tsx     # Back to Top
│   │   ├── admin/                    # Admin Components
│   │   │   ├── AdminSidebar.tsx     # Sidebar
│   │   │   ├── SiteSettingsCard.tsx # Site Settings
│   │   │   ├── ThemeCard.tsx        # Theme Selector
│   │   │   ├── WidgetSettingsCard.tsx # Widget Settings
│   │   │   ├── WallpaperSettingsCard.tsx # Wallpaper Settings
│   │   │   ├── SecurityCard.tsx     # Security Settings
│   │   │   ├── DataManagementCard.tsx # Data Management
│   │   │   ├── BackupCard.tsx       # Cloud Backup
│   │   │   ├── DocsCard.tsx         # Documentation
│   │   │   ├── SettingsPanel.tsx     # Settings Container
│   │   │   └── Toast.tsx            # Notifications
│   │   ├── monitor/                  # Monitor Components
│   │   │   ├── SystemMonitor.tsx    # Monitor Interface
│   │   │   ├── MonitorDashboard.tsx # Full Dashboard
│   │   │   ├── MiniMonitor.tsx      # Mini Monitor
│   │   │   └── TickerMonitor.tsx   # Ticker Status
│   │   ├── home/                    # Homepage Components
│   │   │   ├── HeroSection.tsx
│   │   │   ├── BookmarkDragOverlay.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── LiteBackground.tsx
│   │   │   ├── ReadLaterHero.tsx
│   │   │   ├── ReadLaterSection.tsx
│   │   │   ├── SearchHint.tsx
│   │   │   ├── SortableCard.tsx
│   │   │   └── WeatherDisplay.tsx
│   │   ├── SystemMonitorCard.tsx    # System Monitor Card
│   │   ├── HardwareIdentityCard.tsx  # Hardware ID Card
│   │   ├── HardwareSpecsCard.tsx     # Hardware Specs Card
│   │   ├── Header.tsx                # Header
│   │   ├── HeroCard.tsx             # Hero Card
│   │   ├── VitalSignsCard.tsx       # Vital Signs Card
│   │   ├── NetworkTelemetryCard.tsx  # Network Telemetry Card
│   │   ├── ProcessMatrixCard.tsx    # Process Matrix Card
│   │   ├── AddBookmarkModal.tsx     # Add Bookmark Modal
│   │   ├── CategoryEditModal.tsx    # Category Edit Modal
│   │   ├── AdminLogin.tsx           # Login Page
│   │   ├── ForcePasswordChange.tsx  # Force Password Change
│   │   ├── BentoCard.tsx            # Bento Card
│   │   ├── BentoGrid.tsx            # Bento Grid
│   │   ├── BookmarkCard.tsx         # Bookmark Card
│   │   ├── BookmarkCardContent.tsx  # Bookmark Card Content
│   │   ├── BookmarkGrid.tsx         # Bookmark Grid
│   │   ├── IconManager.tsx          # Icon Manager
│   │   ├── IconifyPicker.tsx        # Iconify Picker
│   │   ├── IconRenderer.tsx         # Icon Renderer
│   │   ├── ContextMenu.tsx          # Context Menu
│   │   ├── VirtualBookmarkList.tsx  # Virtual Scroll List
│   │   ├── SortableBookmarkCard.tsx # Sortable Bookmark Card
│   │   ├── ErrorBoundary.tsx        # Error Boundary
│   │   ├── CommandPalette.tsx       # Command Palette
│   │   └── Spotlight.tsx            # Spotlight
│   ├── hooks/                        # Custom Hooks
│   │   ├── useBookmarkStore.ts
│   │   ├── useHashRouter.ts
│   │   ├── useAuth.ts
│   │   ├── useTheme.tsx
│   │   ├── useTime.ts
│   │   ├── useWeather.ts
│   │   ├── useNetworkEnv.ts
│   │   ├── useDragAndDrop.ts
│   │   ├── useLazyRender.ts
│   │   ├── usePagination.ts
│   │   ├── useSiteSettings.ts
│   │   └── useSystemVital.ts
│   ├── contexts/
│   │   └── AdminContext.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── i18n.ts
│   │   ├── animation.ts
│   │   ├── icons.ts
│   │   ├── env.ts
│   │   ├── error-handling.ts
│   │   └── utils.ts
│   ├── pages/
│   │   └── Admin.tsx
│   ├── types/
│   │   └── bookmark.ts
│   ├── data/
│   │   └── quotes.ts
│   ├── locales/
│   │   ├── zh.json
│   │   ├── en.json
│   │   ├── ja.json
│   │   └── ko.json
│   ├── __tests__/
│   ├── App.tsx
│   └── index.css
├── server/                           # Backend Source
│   ├── src/
│   │   ├── routes/
│   │   │   ├── bookmarks.ts
│   │   │   ├── categories.ts
│   │   │   ├── quotes.ts
│   │   │   ├── admin.ts
│   │   │   ├── settings.ts
│   │   │   ├── system.ts
│   │   │   ├── visits.ts
│   │   │   ├── health-check.ts
│   │   │   ├── logs.ts
│   │   │   ├── backup.ts
│   │   │   ├── data.ts
│   │   │   ├── metadata.ts
│   │   │   └── index.ts
│   │   ├── services/
│   │   │   ├── metadata.ts
│   │   │   └── backup.ts
│   │   ├── middleware/
│   │   ├── utils/
│   │   ├── index.ts
│   │   ├── db.ts
│   │   └── schemas.ts
│   └── data/
│       └── zen-garden.db
├── .github/
│   └── workflows/
│       └── docker-publish.yml
├── Dockerfile
├── docker-compose.yml
├── build-multiarch.sh
├── nginx.conf
├── vite.config.ts
├── tailwind.config.js
├── vitest.config.ts
└── package.json
```

---

## Installation

### Default Admin Account

| Username | Password   |
| -------- | ---------- |
| admin    | admin123   |

> ⚠️ **Security Notice**: Please change the default password after first login!

---

### Option 1: Windows Local Installation

#### Prerequisites

- **Node.js 20+**: [Download](https://nodejs.org/)
- **Git**: [Download](https://git-scm.com/)

#### Steps

**Step 1: Install Node.js**

1. Visit https://nodejs.org/
2. Download **LTS** (recommended 20.x or higher)
3. Run installer, click **Next** to finish
4. Verify: Open cmd, type:
   ```bash
   node -v
   npm -v
   ```

**Step 2: Download Project**

```bash
cd D:\Projects
git clone https://github.com/cropflre/NOWEN.git
cd NOWEN
```

**Step 3: Install Dependencies**

```bash
npm install
cd server
npm install
cd ..
```

**Step 4: Start Services**

**Window 1 - Backend:**
```bash
cd D:\Projects\NOWEN\server
npm run dev
```

**Window 2 - Frontend:**
```bash
cd D:\Projects\NOWEN
npm run dev
```

**Step 5: Access**

Open browser: http://localhost:5173

---

### Option 2: Docker Installation

#### Prerequisites

- **Docker**: [Install Guide](https://docs.docker.com/get-docker/)
- **Docker Compose**: Usually included with Docker Desktop

#### Steps

**Method A: Use Docker Hub Image (Recommended)**

```bash
docker pull cropflre/nowen:latest

cat > docker-compose.yml << 'EOF'
services:
  nowen:
    image: cropflre/nowen:latest
    container_name: nowen
    restart: unless-stopped
    ports:
      - "3000:3000"
    volumes:
      - nowen-data:/app/server/data
      - nowen-backup:/app/.data-backup
      - /:/host:ro
      - /proc:/host/proc:ro
      - /sys:/host/sys:ro
      - /var/run/docker.sock:/var/run/docker.sock
    environment:
      - NODE_ENV=production
      - SI_FILESYSTEM_DISK_PREFIX=/host
    privileged: true

volumes:
  nowen-data:
    name: nowen-data
  nowen-backup:
    name: nowen-backup
EOF

docker-compose up -d
```

**Access**: http://localhost:3000

---

### Option 3: Synology NAS Installation

1. Install **Container Manager** from Package Center
2. Create `nowen` folder in `/docker`
3. Upload project files or use SSH:
   ```bash
   ssh admin@your-nas
   cd /volume1/docker
   git clone https://github.com/cropflre/NOWEN.git nowen
   ```
4. Create project in Container Manager
5. Access: `http://NAS-IP:3000`

> ✅ Data is protected by Named Volume + backup mechanisms.

---

### Option 4: UGREEN NAS Installation

1. Install **Docker** from App Center
2. Create `nowen` folder in `/docker`
3. Upload project files
4. Use Docker Compose to deploy
5. Access: `http://NAS-IP:3000`

---

### Option 5: fnOS Installation

1. Install **Docker** from App Center
2. SSH connect:
   ```bash
   ssh root@your-nas
   cd /vol1/1000/docker
   git clone https://github.com/cropflre/NOWEN.git nowen
   cd nowen
   docker-compose up -d --build
   ```
3. Access: `http://NAS-IP:3000`

---

### Option 6: QNAP NAS Installation

1. Install **Container Station** from App Center
2. Create `nowen` folder in `/share/Container`
3. Upload project files or use SSH
4. Create application in Container Station
5. Access: `http://NAS-IP:3000`

---

### Option 7: ZSpace NAS Installation

1. Enable **Docker** service
2. SSH connect:
   ```bash
   ssh root@your-nas
   cd /Volume1/docker
   git clone https://github.com/cropflre/NOWEN.git nowen
   cd nowen
   docker-compose up -d --build
   ```
3. Access: `http://NAS-IP:3000`

---

### Option 8: ARM64 Development Board Installation (RK3588/RK3576/RK3566 etc.)

> For Rockchip RK3588, RK3576, RK3566 and Apple Silicon devices

#### Prerequisites

- ARM64 device (`aarch64`), Linux system
- Docker and Docker Compose installed

```bash
uname -m  # Should output: aarch64
```

#### Steps

**Method A: Use Docker Hub Image**

```bash
docker pull cropflre/nowen:latest

mkdir -p ~/nowen && cd ~/nowen
# Create docker-compose.yml with above configuration
docker compose up -d
```

**Method B: Build Locally**

```bash
git clone https://github.com/cropflre/NOWEN.git
cd NOWEN
docker compose up -d --build
```

**Access**: `http://board-IP:3000`

#### Performance Tips

| Device | Recommendation |
| ------ | --------------- |
| **RK3588** (8-core/8GB+) | Full features, all monitors |
| **RK3576** (8-core/4GB+) | Enable Lite mode, disable meteor effects |
| **RK3566** (4-core/2GB+) | Enable Lite mode, disable some monitors |

---

## Docker Configuration

### Port Mapping

| Port | Purpose                       |
| ---- | ------------------------------|
| 3000 | Web UI (Nginx proxied)        |
| 3001 | Backend API (internal)         |

### Data Persistence

Database at `/app/server/data/zen-garden.db`

> 💡 Named Volume + backup mechanisms ensure data survives container updates.

### System Monitoring Configuration

```yaml
volumes:
  - /:/host:ro
  - /proc:/host/proc:ro
  - /sys:/host/sys:ro
  - /var/run/docker.sock:/var/run/docker.sock
environment:
  - SI_FILESYSTEM_DISK_PREFIX=/host
  - PROC_PATH=/host/proc
  - SYS_PATH=/host/sys
  - FS_PATH=/host
privileged: true
```

### Environment Variables

| Variable                  | Default    | Description           |
| ------------------------- | ---------- | ---------------------|
| NODE_ENV                  | production | Runtime              |
| PORT                      | 3001       | Backend port         |
| SI_FILESYSTEM_DISK_PREFIX | /host      | Filesystem prefix    |

---

## API Reference

### Bookmark API

| Method | Path                       | Auth | Description       |
| ------ | -------------------------- | ---- | -----------------|
| GET    | `/api/bookmarks`           | ❌   | Get all bookmarks |
| GET    | `/api/bookmarks/paginated`| ❌   | Paginated bookmarks |
| POST   | `/api/bookmarks`          | ✅   | Create bookmark   |
| PATCH  | `/api/bookmarks/:id`      | ✅   | Update bookmark   |
| DELETE | `/api/bookmarks/:id`      | ✅   | Delete bookmark   |
| PATCH  | `/api/bookmarks/reorder`  | ✅   | Reorder bookmarks |

### Category API

| Method | Path                    | Auth | Description        |
| ------ | ----------------------- | ---- | ------------------|
| GET    | `/api/categories`      | ❌   | Get all categories |
| POST   | `/api/categories`      | ✅   | Create category    |
| PATCH  | `/api/categories/:id`  | ✅   | Update category    |
| DELETE | `/api/categories/:id`  | ✅   | Delete category    |

### Admin API

| Method | Path                       | Auth | Description            |
| ------ | -------------------------- | ---- | ----------------------|
| POST   | `/api/admin/login`        | ❌   | Login (returns JWT)   |
| POST   | `/api/admin/logout`       | ✅   | Logout                |
| GET    | `/api/admin/verify`       | ✅   | Verify token          |
| POST   | `/api/admin/change-password` | ✅ | Change password    |
| POST   | `/api/admin/change-username` | ✅ | Change username    |

### Backup API

| Method   | Path                            | Auth | Description              |
| -------- | ------------------------------- | ---- | ------------------------|
| GET      | `/api/backup/config`           | ✅   | Get WebDAV config       |
| POST     | `/api/backup/config`           | ✅   | Save WebDAV config      |
| POST     | `/api/backup/now`              | ✅   | Backup now              |
| GET      | `/api/backup/list`             | ✅   | List remote backups     |
| POST     | `/api/backup/restore`          | ✅   | Restore from backup     |
| GET      | `/api/backup/local/download`   | ✅   | Download local JSON     |
| GET      | `/api/backup/local/download-db`| ✅   | Download .db file       |

### Other APIs

| Method | Path                      | Auth | Description              |
| ------ | ------------------------- | ---- | ------------------------|
| GET    | `/api/settings`           | ❌   | Get site settings        |
| PATCH  | `/api/settings`           | ✅   | Update settings          |
| GET    | `/api/system/info`        | ❌   | Get system info          |
| GET    | `/api/system/stats`       | ❌   | Get system stats         |
| POST   | `/api/metadata`           | ❌   | Fetch URL metadata       |
| GET    | `/api/export`             | ✅   | Export all data (JSON)   |
| POST   | `/api/import`             | ✅   | Import data (JSON)       |
| POST   | `/api/factory-reset`      | ✅   | Factory reset            |

---

## Keyboard Shortcuts

| Shortcut      | Action                        |
| ------------- | -----------------------------|
| `⌘/Ctrl + K` | Open Spotlight search        |
| `⌘/Ctrl + N` | Quick new bookmark           |
| `Esc`        | Close current modal          |
| `↑/↓`        | Navigate search results      |
| `Enter`      | Confirm selection            |

---

## Core Highlights

### 1. Professional Theme System

- 8 preset themes (4 dark + 4 light)
- 20+ CSS variables for precise control
- Circle expand animation on theme switch
- Auto mode: follow system or time-based

### 2. Real-time Hardware Monitoring

- `systeminformation` for real hardware data
- CPU, memory, disk, network, process monitoring
- CPU temperature, SMART disk health
- Docker container monitoring
- Independent widget visibility control
- Widget size presets S/M/L

### 3. Premium Interaction Experience

- Bento Grid asymmetric layout
- 3D card mouse tracking
- Spotlight card hover effect
- Border Beam animation
- Meteor & aurora effects
- Physics bounce Toast
- Desktop Dock draggable + position memory
- Mobile energy orb + petal menu + bottom bar
- Sidebar quick navigation
- Frontend category editing
- Lite mode for performance

### 4. Smart Bookmark Management

- Auto metadata fetch
- Drag & drop sort, virtual scroll
- Pin, read later, custom icons
- Quick category creation
- Internal/external URL switching
- Footer text, wallpaper background
- Three monitor modes
- Mobile energy orb navigation

### 5. Containerized Deployment

- Docker one-click deploy
- Multi-arch: amd64 + arm64
- GitHub Actions CI/CD
- Docker Hub: `cropflre/nowen`
- Synology, UGREEN, fnOS, QNAP, ZSpace
- ARM64 SBCs and Apple Silicon

---

## Database Schema

### bookmarks

```sql
CREATE TABLE bookmarks (
  id TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  internalUrl TEXT,
  title TEXT NOT NULL,
  description TEXT,
  favicon TEXT,
  ogImage TEXT,
  icon TEXT,
  iconUrl TEXT,
  category TEXT,
  tags TEXT,
  orderIndex INTEGER DEFAULT 0,
  isPinned INTEGER DEFAULT 0,
  isReadLater INTEGER DEFAULT 0,
  isRead INTEGER DEFAULT 0,
  createdAt TEXT,
  updatedAt TEXT
);
```

### categories

```sql
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT,
  color TEXT,
  orderIndex INTEGER DEFAULT 0
);
```

---

## FAQ

**Q: Docker build failed?**

A: Use pre-built image:
```bash
docker pull cropflre/nowen:latest
```

**Q: Cannot access after container starts?**

A: Check port:
```bash
# Windows
netstat -ano | findstr :3000

# Linux/Mac
lsof -i :3000
```

**Q: Data lost after update?**

A: Ensure volume mapping:
```bash
-v /your/path:/app/server/data
```

**Q: No hardware monitoring data?**

A: Ensure proper volume mounts and `privileged: true` in docker-compose.yml.

**Q: How to backup?**

A: Admin Panel → Data Management → Export JSON or configure WebDAV backup.

---

## Changelog

### v0.1.0

#### 🎉 Initial Release

**Core Features**
- Bookmark management (CRUD, drag sort, virtual scroll)
- Category management (name, icon, color)
- Icon management (custom upload)
- Quote management
- Spotlight search (multi-engine, bookmark search)
- Pin feature (Bento Grid)
- Context menu

**System Monitoring**
- Real-time hardware monitoring (CPU, memory, disk, network, process)
- 5 monitor cards
- Dock mini monitor (desktop)
- Ticker status bar (mobile)
- Widget visibility control

**Theme System**
- 8 preset themes (4 dark + 4 light)
- Circle expand animation
- Auto mode
- 20+ CSS variables

**Admin Panel**
- Complete admin system
- Site settings, theme settings, widget settings, security settings, data management

**Visual Design**
- Light/dark mode
- Glassmorphism
- Border Beam
- 3D card tracking
- Meteor & aurora effects

**Deployment**
- Docker (amd64 + arm64)
- GitHub Actions CI/CD
- Docker Hub official image
- NAS platforms support
- ARM64 SBC support

---

## License

MIT License

---

## Contributing

Contributions welcome!

1. Fork the repo
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Create Pull Request

---

## Acknowledgments

- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
- [sql.js](https://sql.js.org/)
- [systeminformation](https://github.com/sebhildebrandt/systeminformation)
- [dnd-kit](https://dndkit.com/)

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/cropflre">cropflre</a>
</p>
