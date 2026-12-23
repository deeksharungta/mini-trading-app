# Server

- Route handlers stay thin: check the input, call a function, return the result.
- Prices come through one price source interface. Simulated and real prices are two versions of it, and nothing else knows which is running.
- Use real prices when they are available and simulated ones otherwise. Always tell the client which source is running.
- Check every request and socket message with a zod schema. Reject what doesn't match.
- Limit message size, and how many stocks one connection can follow.
- Clean up timers and subscriptions when a client disconnects.
- Keep API keys on the server. Never log them or send them to a client.
