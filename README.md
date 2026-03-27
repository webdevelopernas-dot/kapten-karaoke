# 🎤 Kapten Karaoke

A fully functional, mobile-friendly karaoke web application with real-time lyrics synchronization, vocal/instrumental toggle, pitch/tempo control, and offline support.

![Kapten Karaoke](https://img.shields.io/badge/Kapten-Karaoke-purple)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-cyan)

## ✨ Features

### Core Features
- 🎵 **Audio Player** - Play, pause, seek, and volume control with MP3 support
- 🎤 **Auto-Synced Lyrics** - Load .lrc files automatically based on song name
- 🎛️ **Vocal/Instrumental Toggle** - Seamlessly switch between vocal and minus-one tracks
- 📚 **Song Library** - Dynamic song loading with search and filter
- 📱 **Mobile-First Design** - Fully responsive, optimized for phones and tablets
- 🌙 **Dark Mode UI** - Spotify-like dark theme perfect for karaoke

### Advanced Features
- 🎚️ **Pitch Control** - Change key (+/- 12 semitones)
- ⏩ **Tempo Control** - Adjust playback speed (0.5x - 1.5x)
- 💾 **Offline Support** - Service Worker caches songs for offline playback
- 🖥️ **Fullscreen Mode** - Immersive karaoke experience
- 🔍 **Search & Filter** - Find songs by title, artist, or genre

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd kapten-karaoke
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

### Production Build

```bash
npm run build
```

The built files will be in the `dist/` folder.

## 📁 Folder Structure

```
kapten-karaoke/
├── public/
│   ├── songs/              # MP3 audio files
│   │   ├── song-vocal.mp3  # Vocal version
│   │   ├── song-instrumental.mp3  # Minus-one version
│   │   └── songs.json      # Song metadata
│   ├── lyrics/             # LRC lyric files
│   │   └── song.lrc
│   ├── images/             # Cover images
│   │   └── cover1.jpg
│   └── sw.js               # Service Worker
├── src/
│   ├── components/         # React components
│   ├── hooks/              # Custom hooks
│   ├── stores/             # State management
│   ├── utils/              # Utilities (LRC parser)
│   ├── types/              # TypeScript types
│   ├── App.tsx             # Main app
│   └── main.tsx            # Entry point
└── package.json
```

## 🎵 Adding Your Own Songs

### 1. Prepare Audio Files

For each song, you need:
- **Vocal version**: `songname-vocal.mp3`
- **Instrumental version**: `songname-instrumental.mp3`

### 2. Create LRC Lyrics File

Create a `.lrc` file with timed lyrics:

```
[ti:Song Title]
[ar:Artist Name]
[al:Album Name]
[length:03:45]

[00:00.00]First line of lyrics
[00:05.50]Second line of lyrics
[00:10.25]Third line of lyrics
```

**Time format**: `[mm:ss.xx]` where xx is hundredths of a second

### 3. Add Cover Image (Optional)

Add a JPG/PNG cover image to `public/images/`

### 4. Update songs.json

Add your song to `public/songs/songs.json`:

```json
{
  "id": "2",
  "title": "Your Song Title",
  "artist": "Artist Name",
  "cover": "/images/your-cover.jpg",
  "vocalSrc": "/songs/your-song-vocal.mp3",
  "instrumentalSrc": "/songs/your-song-instrumental.mp3",
  "lrcSrc": "/lyrics/your-song.lrc",
  "duration": 225,
  "genre": "Pop",
  "language": "English"
}
```

### 5. Restart the app

Your new song will appear in the library!

## 🛠️ Creating LRC Files

### Option 1: Manual Creation
Use a text editor and time each line manually.

### Option 2: LRC Editors
- [LRC Generator](https://lrcgenerator.com)
- [MiniLyrics](http://www.crintsoft.com)
- [Aegisub](https://aegisub.org) (export to LRC)

### Option 3: Online Tools
- Search for "LRC lyrics download" + your song name
- Many lyrics websites provide LRC format

## 🌐 Deployment

### GitHub Pages

1. Build the project:
```bash
npm run build
```

2. Copy `public/` contents to `dist/`

3. Deploy `dist/` folder to GitHub Pages

### Vercel

```bash
npm i -g vercel
vercel --prod
```

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### Local Server (XAMPP/WAMP)

1. Build the project: `npm run build`
2. Copy `dist/` contents to your web server folder
3. Ensure MP3 files are served with correct MIME type

## 📱 PWA Support

The app includes:
- Service Worker for offline caching
- Web App Manifest (add to home screen)
- Responsive design for all screen sizes

To install as app:
- **Chrome**: Menu → Install Kapten Karaoke
- **Safari**: Share → Add to Home Screen
- **Firefox**: Menu → Install

## 🔧 Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Audio Playback | ✅ | ✅ | ✅ | ✅ |
| Service Worker | ✅ | ✅ | ✅ | ✅ |
| Fullscreen | ✅ | ✅ | ✅ | ✅ |
| Web Audio API | ✅ | ✅ | ✅ | ✅ |

## 🎨 Customization

### Change Theme Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#9333ea', // Purple
    foreground: '#ffffff',
  },
  accent: {
    DEFAULT: '#ec4899', // Pink
    foreground: '#ffffff',
  },
}
```

### Adjust Layout

Edit `src/App.tsx` to change the layout and components.

## 🐛 Troubleshooting

### Audio not playing
- Check browser autoplay settings
- Ensure MP3 files are in correct format
- Check browser console for errors

### Lyrics not showing
- Verify LRC file format is correct
- Check file path in songs.json
- Ensure time format is [mm:ss.xx]

### Offline not working
- Check Service Worker registration in console
- Ensure HTTPS (required for SW)
- Clear cache and reload

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🙏 Credits

- Built with [React](https://react.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Audio powered by [Howler.js](https://howlerjs.com)

---

**Happy Singing! 🎤🎵**
