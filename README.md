# 🦜 PetClip

**Faceless AI video generator for bird/reptile/exotic pet groomers**

Upload before/after grooming photos → get viral TikTok/Reels/Shorts videos. No face required. Zero editing skills needed.

## What

PetClip solves a specific problem: bird, reptile, and exotic pet groomers have no tools to create faceless social content from their before/after work. While dog groomers (GroomGone) and cat groomers (CatClip) have dedicated apps, the exotic pet space is completely untapped.

## Trends

- `birdtok` — parrot, cockatiel, macaw grooming content viral
- `reptiletok` — bearded dragon, leopard gecko, chameleon grooming
- `exotic-pet-grooming` — hedgehogs, ferrets, sugar gliders
- `pet-transformation` — before/after content performs 4.2x better
- `faceless-content` — no face, no voice, pure pet content

## Stack

- **Backend:** NestJS + MongoDB + GraphQL
- **Video:** FFmpeg + TTS + Cloudinary
- **Social:** TikTok API, Instagram API, YouTube API
- **Frontend:** Next.js + Material UI

## Quick Start

```bash
npm install
npm run start:dev
```

## Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/petclip
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
TIKTOK_CLIENT_KEY=
TIKTOK_CLIENT_SECRET=
TIKTOK_REDIRECT_URI=
INSTAGRAM_CLIENT_ID=
INSTAGRAM_CLIENT_SECRET=
INSTAGRAM_REDIRECT_URI=
YOUTUBE_CLIENT_ID=
YOUTUBE_CLIENT_SECRET=
YOUTUBE_REDIRECT_URI=
OPENAI_API_KEY=
ELEVENLABS_API_KEY=
```

## Features

1. **Upload Module** — Before/after pet grooming photo upload → Cloudinary
2. **Video Generation** — FFmpeg scenes, text overlays, transitions, TTS narration
3. **5 Video Styles:** NATURE, TROPICAL, DESERT, AQUATIC, PRECISION
4. **3 Aspect Ratios:** 9:16 (TikTok), 1:1 (Instagram), 16:9 (YouTube)
5. **Social Accounts** — TikTok, Instagram, YouTube OAuth
6. **Auto-Post** — Publish directly to connected platforms

## Revenue Target

$5K-$10K/month via subscription model for pet groomers, exotic pet shops, and reptile breeders.

## Repo

https://github.com/sinjin-haus1/petclip