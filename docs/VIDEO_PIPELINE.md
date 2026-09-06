# Video Compression & Callback Pipeline

AI Shiksha delegates large video compression to the companion `Automize` FastAPI microservice (`Automize/` submodule).

## Processing Flow

1. Instructors upload raw video files via the LMS frontend and upload module (`Backend/src/modules/upload/`).
2. The `Automize` service hashes incoming media (SHA-256) to skip redundant compression and queues background FFmpeg transcoding to web-optimized MP4 (H.264/AAC).
3. Upon completion, `Automize` sends the compressed asset to the backend callback endpoint handled by `VideoCallbackController` (`Backend/src/modules/upload/video-callback.controller.ts`), authenticated with `INTERNAL_SERVICE_KEY`.
4. The backend updates the lesson video record via Prisma.

## Troubleshooting

- **401 Unauthorized on callback:** Confirm `INTERNAL_SERVICE_KEY` matches between `Automize` and `Backend`.
- **Upload timeouts:** Check reverse proxy limits in `Caddyfile` and Cloud Run request timeout settings.
- **Repeated uploads:** Failed callbacks retain compressed output temporarily in `Automize` to enable fast retries.
