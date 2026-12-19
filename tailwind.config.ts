import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          50: '#f0faf5',
          100: '#e7f4ed',
          200: '#cfe4da',
          300: '#abc9ba',
          400: '#597569',
          500: '#49675b',
          600: '#365649',
          700: '#244337',
          800: '#17372b',
          900: '#102b22',
        },
        columbia: {
          50: '#e6f8ef',
          100: '#cff3e1',
          200: '#a1e6c6',
          300: '#6bcea5',
          400: '#33aa7b',
          500: '#10835c',
          600: '#076746',
          700: '#065339',
          800: '#06432f',
          900: '#053425',
        },
      },
    },
  },
  plugins: [],
};

export default config;
