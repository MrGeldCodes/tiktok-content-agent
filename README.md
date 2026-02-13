# TikTok Content Agent 🎬

A template for automating TikTok slideshow content with AI. Built on [Clawdbot](https://github.com/clawdbot/clawdbot).

## What It Does

- Generates 6-slide TikTok slideshows using AI
- Posts as drafts (you add trending sound + publish)
- Tracks performance and learns what works

## The Flow

```
Generate slides → Post draft → Add music manually → Publish → Track → Learn → Repeat
```

**Why manual music?** TikTok has no API for adding sounds. Trending audio = 10-100x reach difference.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy environment template:
```bash
cp .env.example .env
```

3. Fill in your API keys in `.env`

4. Configure your niche in `config.json`

## Configuration

Edit `config.json` to set your niche:

```json
{
  "niche": "your-niche-here",
  "hashtags": ["fyp", "viral", "yourniche"],
  "hookPatterns": [
    "Things nobody tells you about {topic}",
    "Red flags in {topic}",
    "{number} mistakes people make with {topic}"
  ]
}
```

## Usage

```bash
# Generate a slideshow
node scripts/generate.js

# Post draft to TikTok
node scripts/post-draft.js

# Review analytics
node scripts/analytics.js
```

## File Structure

```
├── config.json         # Your niche settings
├── scripts/
│   ├── generate.js     # Create slideshows
│   ├── post-draft.js   # Upload to TikTok
│   └── analytics.js    # Track performance
├── memory/
│   ├── learnings.md    # What works
│   └── hooks.md        # Winning hooks
├── queue/              # Ready to post
└── posted/             # Published content
```

## Required APIs

| API | Purpose | Get It |
|-----|---------|--------|
| OpenAI | Image generation (DALL-E) | [platform.openai.com](https://platform.openai.com) |
| Postiz | TikTok draft posting | [postiz.com](https://postiz.com) |

## How Learning Works

The system tracks every post:
- **Winners** (high views) → patterns saved to `memory/hooks.md`
- **Flops** (low views) → analyzed in `memory/learnings.md`

Each generation reads memory first, improving over time.

## License

MIT
