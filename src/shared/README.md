# src/shared/

Plain TypeScript used by both the frontends and the Worker. Keep it free of browser-only and Worker-only APIs so it runs in both places.

- `gsm.ts`: `sanitize()` and a segment counter for text messages
- `availability.ts`: slot calculation (pure function, heavily tested)
- `pricing.ts`: totals, tax and card-fee calculation
- `time.ts`: UTC to Central time conversions and formatting
- `validation.ts`: Zod schemas for forms and API requests
- `types.ts`: shared types (Booking, Order, Message and others)
