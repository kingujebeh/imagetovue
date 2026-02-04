# ImageToVue

Personal CLI + API tool for converting UI screenshots into Vue 3 SFC or HTML + Tailwind.

## Requirements
- Node.js 18+
- Vision-capable LLM (OpenAI supported out of the box)

## Environment variables
Create a `.env` file in the repo root or export env vars:

```
LLM_PROVIDER=openai
LLM_MODEL=gpt-4o-mini
OPENAI_API_KEY=your-key
OPENAI_BASE_URL=https://api.openai.com/v1
```

## Install
```
npm install
```

## CLI usage
```
node packages/cli/src/cli.js --image path/to/ui.png --format vue
```

## API + GUI usage
In one terminal:
```
npm --workspace @imagetovue/app run dev:web
```

In another:
```
npm --workspace @imagetovue/app run dev:server
```

The web UI will run on Vite's dev server (default 5173) and the API on port 3000.

## Production build
```
npm --workspace @imagetovue/app run build:web
npm --workspace @imagetovue/app start
```
