# Studio Rukovanjski

Minimalist portfolio website for Studio Rukovanjski, a Croatian graphic design studio.

## Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
studio-rukovanjski/
├── app/                    # Next.js app router pages
├── components/             # React components
├── context/               # React context (language)
├── data/                  # Projects JSON data
└── public/projects/       # Project images
```

## Adding Projects

Edit `data/projects.json` and add images to `public/projects/[slug]/`

## Language Toggle

The site supports HR/EN toggle in the header. Language preference is saved in localStorage.

## Design Inspiration

Minimalist design inspired by https://manasteriotti.com/
