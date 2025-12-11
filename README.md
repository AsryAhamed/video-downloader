# 🎥 Multi-Platform Video Downloader

A beautiful, modern, and responsive video downloader web application built with React and Node.js. Download videos from YouTube, Facebook, and Instagram with ease!

## ✨ Features

- 🎬 Download videos from **YouTube**, **Facebook**, and **Instagram**
- 🎯 Auto-detect platform from URL
- 📊 Multiple quality options (360p, 480p, 720p, 1080p, 4K)
- 🎵 MP3 audio download (YouTube only)
- 🖼️ Download video thumbnails
- 📱 Fully responsive design
- 🎨 Modern glassmorphism UI
- ⚡ Fast and efficient
- 🔒 Safe and secure

## 🛠️ Tech Stack

### Frontend
- React 18
- Vite
- TailwindCSS
- React Router
- Axios
- Lucide Icons

### Backend
- Node.js
- Express
- ytdl-core
- Axios
- Puppeteer
- FFmpeg

## 🚀 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/video-downloader.git
cd video-downloader
```

### Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
```env
PORT=5000
NODE_ENV=development
```

Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:5000`

### Frontend Setup
```bash
cd frontend
npm install
```

Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📖 Usage

1. Open your browser and go to `http://localhost:3000`
2. Paste a video URL from YouTube, Facebook, or Instagram
3. Click "Get Video" to fetch video information
4. Select your preferred quality
5. Click "Download MP4" to download the video

## 🎯 Supported Platforms

- ✅ YouTube (Videos, Shorts)
- ✅ Facebook (Videos, Watch)
- ✅ Instagram (Posts, Reels, IGTV)

## 📂 Project Structure
```
video-downloader/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Asry Ahamed**

- GitHub: [@asryahamed](https://github.com/asryahamed)
- Email: asry.bsc@gmai.com

## 🙏 Acknowledgments

- [ytdl-core](https://github.com/fent/node-ytdl-core) for YouTube downloading
- [TailwindCSS](https://tailwindcss.com/) for styling
- [Lucide Icons](https://lucide.dev/) for beautiful icons

## ⚠️ Disclaimer

This tool is for educational purposes only. Please respect copyright laws and terms of service of the platforms. Always ensure you have the right to download and use the content.

---

Made with ❤️ by Asry Ahamed
