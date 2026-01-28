# Multi-Agent Research Assistant Frontend

A Next.js frontend for the Multi-Agent Research Assistant that uses LangGraph workflow to provide comprehensive answers from multiple sources.

## Features

- **Professional UI**: Clean, modern interface without emojis
- **Real-time Workflow Tracking**: See each step of the multi-agent process
- **Document Upload**: Add new documents to the knowledge base
- **Contradiction Detection**: Highlights conflicting information from sources
- **Source Attribution**: Shows which documents were used for answers

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Lucide React Icons
- React Markdown

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

## Project Structure

```
├── app/
│   ├── page.tsx          # Main dashboard
│   ├── upload/           # Document upload page
│   └── layout.tsx        # Root layout
├── components/
│   ├── AnswerDisplay.tsx # Answer with sources
│   ├── TracePanel.tsx    # Workflow trace
│   ├── SearchBox.tsx     # Question input
│   ├── LoadingState.tsx  # Loading animation
│   └── Logo.tsx          # Professional logo
└── lib/
    └── api.ts            # API service
```

## API Integration

The frontend connects to a NestJS backend that orchestrates the multi-agent workflow using LangGraph.

## Deployment

Build for production:
```bash
npm run build
npm start
```