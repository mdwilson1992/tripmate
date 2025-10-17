# TripMate - AI-Powered Travel Planner

A modern, interactive web application that makes planning trips effortless, personalized, and fun. TripMate combines flight search, accommodations, and activities into a single, beautifully designed dashboard.

![TripMate Screenshot](https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=600&fit=crop)

## ✨ Features

### 🏠 Landing Page
- Clean, modern hero section with travel imagery
- Compelling call-to-action to start trip planning
- Smooth animations and transitions (Framer Motion)
- Fully responsive design for all devices

### 🧙‍♂️ Trip Planning Wizard
- **Step 1**: Destination and travel dates selection
- **Step 2**: Flight preferences (class, airlines, direct flights)
- **Step 3**: Accommodation preferences (budget, type, amenities)
- **Step 4**: Activity categories and preferences
- **Step 5**: Review and confirm selections

### 📊 Travel Dashboard
- Central hub for managing trip components
- Flight, accommodation, and activity cards
- Edit/remove functionality for all items
- Export and share itinerary options
- User authentication and personalized experience

### 🔐 Authentication
- Secure sign-up and sign-in with email/password
- Password validation and security
- Protected routes with middleware
- Persistent login sessions

### 🎨 Modern UI/UX
- Tailwind CSS for styling
- Framer Motion for smooth animations
- Responsive design (mobile-first)
- Clean, intuitive interface
- Loading states and error handling

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tripmate
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your actual values (optional for MVP)
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
tripmate/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Protected dashboard
│   ├── api/               # API routes
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── landing/           # Landing page components
│   ├── dashboard/         # Dashboard components
│   ├── wizard/            # Trip planning wizard
│   └── shared/            # Reusable components
├── lib/                   # Utilities and configurations
│   ├── api/               # Mock API services
│   ├── auth/              # Authentication logic
│   └── store/             # Zustand state management
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 14+** - React framework with App Router
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icons
- **Zustand** - Lightweight state management

### Backend & Data
- **Next.js API Routes** - Serverless API endpoints
- **localStorage** - Client-side data persistence (MVP)
- **Mock APIs** - Realistic data simulation

### Development
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **Tailwind CSS** - Utility-first styling

## 📱 Usage

### 1. Landing Page
- Visit the homepage to see the hero section
- Click "Start Planning Your Trip" to open the wizard

### 2. Trip Planning
- Follow the 5-step wizard to plan your trip:
  - Select destination and dates
  - Choose flight preferences
  - Pick accommodation preferences
  - Select activity categories
  - Review and add to dashboard

### 3. Dashboard
- View all your trip components in organized cards
- Edit or remove items as needed
- Export or share your itinerary
- Plan additional trips

### 4. Authentication
- Create an account or sign in
- Access protected dashboard features
- Persistent login sessions

## 🔮 Future Enhancements

### Phase 7: Database Integration
- Migrate from localStorage to MongoDB Atlas
- User data persistence
- Trip history and favorites

### Phase 8: Real API Integration
- Live flight data (Google Flights, Skyscanner)
- Real-time hotel availability (Booking.com, Expedia)
- Activity bookings (TripAdvisor, Viator)

### Phase 9: AI Features
- OpenAI integration for chatbot
- Personalized recommendations
- Smart trip optimization

### Phase 10: Advanced Authentication
- OAuth with Google Sign-In
- JWT refresh tokens
- Enhanced security

### Phase 11: Advanced Features
- Trip collaboration
- Budget tracking
- Weather integration
- Mobile app (React Native)

## 🧪 Mock Data

The application currently uses realistic mock data for:
- **Flights**: Delta, American, United, JetBlue with various classes
- **Accommodations**: Hotels, Airbnbs, Hostels, Resorts with amenities
- **Activities**: Culture, Adventure, Food, Nightlife, Relaxation categories

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Component-based architecture

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support, email support@tripmate.com or create an issue in the repository.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**