# MERN Stack Developer Portfolio

A modern, responsive personal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion. This portfolio showcases projects, skills, experience, and provides a contact form for potential clients and employers.

## 🚀 Features

- **Modern UI/UX**: Clean, minimal design with smooth animations
- **Dark Mode**: Full dark mode support with system preference detection
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **SEO Optimized**: Meta tags and semantic HTML for better search engine visibility
- **Fast Performance**: Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## 📦 Installation

1. **Clone the repository** (or download the project)
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── Layout/         # Navbar, Footer, ThemeToggle
│   │   ├── Sections/      # Hero, About, Skills, Projects, Experience, Contact
│   │   ├── UI/            # Reusable UI components
│   │   └── common/        # Shared components
│   ├── data/              # Sample data (projects, skills, experience)
│   ├── hooks/             # Custom React hooks
│   ├── styles/            # Global styles
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

## 🎨 Customization

### Update Personal Information

1. **Hero Section** (`src/components/Sections/Hero.tsx`)
   - Change the name from "John Doe" to your name
   - Update the tagline if needed

2. **About Section** (`src/components/Sections/About.tsx`)
   - Modify the bio text
   - Update the stats (projects, clients, experience)

3. **Projects** (`src/data/projects.ts`)
   - Replace sample projects with your actual projects
   - Update project details, links, and tech stacks

4. **Skills** (`src/data/skills.ts`)
   - Add or remove skills as needed
   - Organize by category (Frontend, Backend, Database, Tools)

5. **Experience** (`src/data/experience.ts`)
   - Update with your work history
   - Add or remove experience entries

6. **Social Links** (`src/data/socialLinks.ts`)
   - Update with your actual social media profiles
   - Modify email and WhatsApp links

7. **Contact Form**
   - The contact form is frontend-only by default
   - For production, integrate with:
     - **EmailJS**: For client-side email sending
     - **Backend API**: Create your own API endpoint
     - **Form Services**: Use services like Formspree, Netlify Forms, etc.

### Styling

- **Colors**: Modify the color palette in `tailwind.config.js`
- **Fonts**: Update font families in `src/styles/globals.css`
- **Animations**: Adjust animation timings in component files

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy:
   - Drag and drop the `dist` folder to Netlify
   - Or connect your Git repository for automatic deployments

### Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### GitHub Pages

1. Install `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file for any environment-specific variables:

```env
VITE_API_URL=your_api_url
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Contact Form Integration

#### Using EmailJS

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create a service and template
3. Install EmailJS:
   ```bash
   npm install @emailjs/browser
   ```
4. Update `src/components/Sections/Contact.tsx` to use EmailJS

#### Using Backend API

1. Create an API endpoint for form submissions
2. Update the `handleSubmit` function in `Contact.tsx`
3. Use `fetch` or `axios` to send form data

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**MERN Stack Developer**

- Portfolio: [Your Portfolio URL]
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) for the amazing build tool
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide](https://lucide.dev/) for beautiful icons

---

Made with ❤️ using React and TypeScript

