# src/server/webhooks/

Endpoints called by outside services, never by users. Each one is protected by a signature check in `middleware/`.

- `twilio-sms.ts`: incoming texts and MMS, STOP/HELP handling
- `twilio-voice.ts`: incoming call, forward, voicemail fallback
- `twilio-callback.ts`: masked callback ("press 1" then dial the customer)
- `twilio-status.ts`: delivery and call status updates
- `square.ts`: payment confirmations
