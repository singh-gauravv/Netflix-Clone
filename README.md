# Netflix Clone

A modern Netflix clone built with React, Vite, and Firebase. This project replicates the core features of Netflix including user authentication, movie browsing, and video playback.

## 🚀 Features

- **User Authentication**: Sign up and login functionality using Firebase Authentication
- **Movie Discovery**: Browse popular movies, top-rated films, upcoming releases, and more
- **Responsive Design**: Optimized for desktop and mobile devices
- **Video Player**: Integrated video player for movie playback
- **Real-time Data**: Movie data fetched from TMDB (The Movie Database) API
- **Modern UI**: Clean, Netflix-inspired interface with smooth animations

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: CSS3, Custom Components
- **Authentication**: Firebase Authentication
- **Database**: Firestore
- **API**: TMDB API for movie data
- **Routing**: React Router DOM
- **Notifications**: React Toastify
- **Build Tool**: Vite
- **Linting**: ESLint

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- npm or yarn
- Firebase project with Authentication and Firestore enabled
- TMDB API key

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd netflix-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore
   - Update the Firebase configuration in `src/firebase.js`

4. **Set up TMDB API**
   - Get your API key from [TMDB](https://www.themoviedb.org/settings/api)
   - The API key is already configured in the code, but you may want to use your own

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
netflix-clone/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images and static data
│   ├── Components/        # Reusable UI components
│   │   ├── Footer/        # Footer component
│   │   ├── Navbar/        # Navigation bar
│   │   └── TitleCards/    # Movie cards display
│   ├── Pages/             # Main application pages
│   │   ├── Home/          # Home page with movie listings
│   │   ├── Login/         # User authentication
│   │   └── Player/        # Video player page
│   ├── firebase.js        # Firebase configuration
│   ├── App.jsx            # Main app component
│   └── main.jsx           # App entry point
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Key Components

### Authentication
- User registration and login
- Firebase Authentication integration
- Secure user sessions

### Movie Discovery
- Popular movies
- Top-rated films
- Upcoming releases
- Now playing movies
- Horizontal scrolling movie cards

### Video Player
- Integrated video player
- Movie trailer/playback functionality

## 🔒 Environment Variables

Make sure to configure the following:

- **Firebase Config**: Update `src/firebase.js` with your Firebase project credentials
- **TMDB API Key**: The API key is included in the code, but consider using environment variables for production

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is for educational purposes. Please respect copyright laws and Netflix's intellectual property.

## 🙏 Acknowledgments

- Netflix for the inspiration
- TMDB for providing movie data
- Firebase for authentication and database services
- React community for excellent documentation

---

**Note**: This is a clone project created for learning purposes. It demonstrates modern React development practices, API integration, and Firebase usage.
