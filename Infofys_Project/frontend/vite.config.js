import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],

  theme: {
      extend: {
        colors: {
          primary: "#2563eb",
          secondary: "#9333ea",
        },
          keyframes: {
            slideDown: {
              from: { opacity: 0, transform: "translateY(-10px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
          },
          animation: {
            slideDown: "slideDown 0.35s ease-out",
          },
      },
    },
})
