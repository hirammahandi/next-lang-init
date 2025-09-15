# Next.js Internationalization App

A modern Next.js application demonstrating internationalization (i18n) capabilities with support for multiple languages and dynamic locale switching.

## 🌍 Features

- **Multi-language Support**: English (en) and Spanish (es) locales
- **Dynamic Locale Switching**: Real-time language switching with smooth transitions
- **Server-Side Rendering**: Optimized for SEO with server-side translation rendering
- **TypeScript**: Full TypeScript support for type safety
- **Tailwind CSS**: Modern styling with utility-first CSS framework
- **Responsive Design**: Mobile-first responsive layout
- **Next.js 15**: Latest Next.js features with App Router and Turbopack

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.3 with App Router
- **Internationalization**: next-intl 4.3.8
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript 5
- **Fonts**: Geist Sans & Geist Mono
- **Package Manager**: pnpm

## 📁 Project Structure

```
src/
├── app/
│   ├── [locale]/              # Locale-specific routes
│   │   ├── (home)/           # Home page group
│   │   │   └── page.tsx      # Home page component
│   │   ├── blog/             # Blog section
│   │   │   └── page.tsx      # Blog page component
│   │   ├── [...rest]/        # Catch-all routes
│   │   ├── layout.tsx        # Locale-specific layout
│   │   └── not-found.tsx     # 404 page
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Root redirect page
├── components/
│   ├── blog.component.tsx           # Blog section component
│   ├── locale-switcher.component.tsx        # Language switcher
│   └── locale-switcher-select.component.tsx # Language selector
├── i18n/
│   ├── navigation.ts         # Internationalized navigation
│   ├── request.ts           # Request configuration
│   └── routing.ts           # Routing configuration
└── middleware.ts            # Next.js middleware for i18n
```

## 🌐 Supported Languages

- **English (en)** - Default locale
- **Spanish (es)** - Secondary locale

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd next-lang
```

2. Install dependencies:

```bash
pnpm install
# or
npm install
# or
yarn install
```

3. Run the development server:

```bash
pnpm dev
# or
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 How It Works

### Internationalization Setup

The app uses `next-intl` for internationalization with the following key components:

1. **Routing Configuration** (`src/i18n/routing.ts`):

   - Defines supported locales (en, es)
   - Sets default locale (English)

2. **Middleware** (`src/middleware.ts`):

   - Handles locale detection and routing
   - Redirects users to appropriate locale-specific URLs

3. **Message Files** (`messages/`):
   - `en.json` - English translations
   - `es.json` - Spanish translations

### Key Features

- **Automatic Locale Detection**: Users are automatically redirected to their preferred language
- **URL Structure**: Clean URLs with locale prefixes (`/en/`, `/es/`)
- **Dynamic Language Switching**: Users can switch languages without page reload
- **SEO Optimized**: Server-side rendering ensures search engines can index translated content

### Components

- **Home Page**: Displays localized title and description
- **Blog Section**: Demonstrates localized content with translations
- **Locale Switcher**: Interactive dropdown for language selection
- **Navigation**: Internationalized navigation menu

## 🔧 Step-by-Step Implementation Guide

Here's how internationalization was implemented in this Next.js application:

### Step 1: Install Dependencies

```bash
pnpm add next-intl
```

### Step 2: Create Message Files

Create translation files in the `messages/` directory:

**`messages/en.json`**:

```json
{
  "global": {
    "title": "Next.js Internationalization",
    "description": "Next.js Internationalization is a framework for building internationalized web applications."
  },
  "blog": {
    "title": "Blog",
    "description": "Blog is a section of the application that allows users to read articles on various topics."
  },
  "localeSwitcher": {
    "label": "Change language",
    "locale": "{locale, select, en {🇺🇸 English} es {🇪🇸 Spanish} other {Unknown}}"
  }
}
```

**`messages/es.json`**:

```json
{
  "global": {
    "title": "Next.js Internacionalización",
    "description": "Next.js Internacionalización es un framework para construir aplicaciones web internacionalizadas."
  },
  "blog": {
    "title": "Blog",
    "description": "Blog es una sección de la aplicación que permite a los usuarios leer artículos sobre temas diversos."
  },
  "localeSwitcher": {
    "label": "Cambiar idioma",
    "locale": "{locale, select, en {English} es {Español} other {Unknown}}"
  }
}
```

### Step 3: Configure Routing

Create `src/i18n/routing.ts`:

```typescript
import { defineRouting } from "next-intl/routing";

const locales = ["en", "es"];

export const routing = defineRouting({
  // A list of all locales that are supported
  locales,
  // Used when no locale matches
  defaultLocale: locales[0],
});
```

### Step 4: Create Request Configuration

Create `src/i18n/request.ts`:

```typescript
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`../messages/${locale}.json`)).default,
}));
```

### Step 5: Create Navigation Configuration

Create `src/i18n/navigation.ts`:

```typescript
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
```

### Step 6: Configure Next.js

Update `next.config.ts`:

```typescript
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default withNextIntl(nextConfig);
```

### Step 7: Create Middleware

Create `src/middleware.ts`:

```typescript
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
```

### Step 8: Update App Structure

Create locale-specific routes in `src/app/[locale]/`:

**`src/app/[locale]/layout.tsx`**:

```typescript
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
```

### Step 9: Create Locale-Specific Pages

**`src/app/[locale]/page.tsx`**:

```typescript
import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations();

  return (
    <div>
      <h1>{t("global.title")}</h1>
      <p>{t("global.description")}</p>
    </div>
  );
}
```

### Step 10: Create Language Switcher Component

**`src/components/locale-switcher.component.tsx`**:

```typescript
"use client";

import { useLocale, useTranslations } from "next-intl";
import { routing } from "@/i18n/routing";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LocaleSwitcher() {
  const t = useTranslations("localeSwitcher");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <select value={locale} onChange={(e) => handleLocaleChange(e.target.value)}>
      {routing.locales.map((cur) => (
        <option key={cur} value={cur}>
          {cur.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
```

### Step 11: Update Root Layout

**`src/app/layout.tsx`**:

```typescript
import { routing } from "@/i18n/routing";
import { redirect } from "next/navigation";

export default function RootLayout() {
  redirect(routing.defaultLocale);
}
```

### Step 12: Test Implementation

1. Run the development server: `pnpm dev`
2. Visit `http://localhost:3000` - should redirect to `/en`
3. Test language switching functionality
4. Verify translations are working correctly
5. Test direct access to `/es` route

This implementation provides:

- ✅ Automatic locale detection
- ✅ Clean URL structure with locale prefixes
- ✅ Server-side rendering for SEO
- ✅ Dynamic language switching
- ✅ Type-safe translations
- ✅ Static generation support

## 🎨 Styling

The app uses Tailwind CSS for styling with:

- Custom color scheme
- Responsive design patterns
- Modern typography with Geist fonts
- Smooth transitions and hover effects

## 🚀 Deployment

### Build for Production

```bash
pnpm build
# or
npm run build
```

### Start Production Server

```bash
pnpm start
# or
npm start
```

### Deploy to Vercel

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add translations for new content
5. Test with different locales
6. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
