# RightsGuard - Base Mini App

**Know your rights, every time.**

RightsGuard is a production-ready Base Mini App that provides instant access to rights information and documentation tools during police interactions. Built with Next.js, TypeScript, and modern web technologies.

## 🛡️ Features

### Core Features
- **State-Specific Know-Your-Rights Guides**: Mobile-optimized guides detailing user rights and prohibited statements during police stops, tailored to their current location or selected state.
- **Bilingual Scripting & Communication Tools**: Pre-written, AI-generated scripts in English and Spanish for common police interaction scenarios.
- **One-Tap Incident Recording**: Discreet feature allowing users to immediately start recording audio and/or video with a single tap.
- **Automated Shareable Incident Summaries**: Auto-generates shareable content for trusted contacts or legal aid.

### Technical Features
- **Base Mini App Integration**: Full Farcaster Frame support with interactive buttons
- **Privy Authentication**: Secure wallet and email authentication
- **OnchainKit Integration**: Base blockchain connectivity
- **Real-time State Management**: Zustand-powered state management
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **PWA Support**: Progressive Web App capabilities
- **TypeScript**: Full type safety throughout the application

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm/yarn/pnpm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rightsguard-base-miniapp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # App Configuration
   NEXT_PUBLIC_APP_NAME=RightsGuard
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   
   # Privy Authentication
   NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
   PRIVY_APP_SECRET=your_privy_app_secret
   
   # Supabase
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   
   # OpenAI
   OPENAI_API_KEY=your_openai_api_key
   
   # Additional API keys as needed...
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: Zustand
- **Authentication**: Privy
- **Blockchain**: Base (via OnchainKit)
- **Database**: Supabase
- **AI**: OpenAI GPT-4
- **Storage**: Pinata IPFS
- **Payments**: Stripe

### Project Structure
```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── providers.tsx   # App providers
├── components/         # React components
│   ├── features/       # Feature-specific components
│   ├── layout/         # Layout components
│   └── ui/            # Reusable UI components
├── hooks/             # Custom React hooks
├── lib/               # Utility libraries
├── store/             # Zustand stores
└── types/             # TypeScript type definitions
```

## 🎯 Core User Flows

### 1. First-Time User Onboarding
1. User clicks on the Base MiniApp frame
2. User connects wallet via Privy or signs up via email
3. App requests location permission
4. Brief onboarding tour highlighting key features
5. User lands on main dashboard

### 2. During a Police Interaction
1. User taps the 'Record' button
2. App immediately starts recording with discreet UI
3. User can access 'What to Say' scripts
4. After interaction, user saves recording and generates summary
5. User selects trusted contacts to share with

### 3. Accessing Rights Information
1. User opens app to find state-specific rights guide
2. User browses 'What to Say' scripts for relevant scenarios
3. User can copy scripts or use text-to-speech
4. User accesses overview of rights during stops

## 🔧 Configuration

### Design System
The app follows a custom design system with these tokens:
- **Colors**: Accent green (`hsl(140 60% 50%)`), neutral grays
- **Typography**: Display, Heading, Body, Caption styles
- **Spacing**: 8px, 12px, 20px system
- **Radius**: 6px, 10px, 16px system
- **Shadows**: Subtle card shadows

### API Integration
- **OpenAI**: Script generation and translation
- **Supabase**: User data and rights guides storage
- **Privy**: Authentication and wallet management
- **Stripe**: Subscription payments
- **Pinata**: IPFS storage for recordings

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
npm run build
npm run start
```

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Build for production
npm run build
```

## 📱 Base Mini App Features

### Farcaster Frame Integration
- Interactive frame with multiple action buttons
- State-specific rights information access
- Direct recording initiation
- Script viewing and sharing

### Frame Actions
1. **Get Rights Info**: Opens state-specific rights guide
2. **Start Recording**: Initiates emergency recording
3. **View Scripts**: Shows communication scripts
4. **Open App**: Launches full application

## 🔒 Security & Privacy

- **End-to-end encryption** for sensitive recordings
- **Local-first storage** with optional cloud backup
- **No tracking** of user interactions
- **GDPR compliant** data handling
- **Secure authentication** via Privy

## 🌍 Internationalization

- **English** and **Spanish** support
- **State-specific** legal information
- **Cultural adaptation** for different communities
- **Accessible design** following WCAG guidelines

## 📄 Legal Disclaimer

This app provides general information about legal rights and is not a substitute for professional legal advice. Users should consult with qualified attorneys for specific legal situations.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@rightsguard.app or join our community Discord.

## 🙏 Acknowledgments

- Built for the safety and empowerment of communities
- Inspired by civil rights organizations and legal advocates
- Powered by Base blockchain and modern web technologies

---

**Remember: Your safety is the priority. Use this app responsibly and only when it's safe to do so.**
