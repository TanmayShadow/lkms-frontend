```
src/
├── components/           # Shared components
│   ├── ui/              # Basic UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Card.tsx
│   │
│   └── layout/          # Layout components
│       ├── Navbar.tsx
│       └── Footer.tsx
│
├── pages/               # Page components
│   ├── Home/
│   │   ├── Home.tsx
│   │   └── styles.css   # Page-specific styles
│   │
│   └── Dashboard/
│       ├── Dashboard.tsx
│       └── styles.css
│
├── hooks/               # Custom hooks
│   ├── useAuth.ts
│   └── useFetch.ts
│
├── api/                 # API calls
│   └── index.ts
│
├── utils/              # Helper functions
│   └── index.ts
│
├── types/             # TypeScript types
│   └── index.ts
│
├── context/           # React Context
│   └── AuthContext.tsx
│
└── assets/           # Static files
    └── images/

# Key config files
├── .env              # Environment variables
├── vite.config.ts    # Vite configuration
├── tsconfig.json     # TypeScript configuration
└── package.json      # Dependencies and scripts
