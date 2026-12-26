# Server

- Route handlers stay thin: check the input, call a function, return the result.
- Prices come through one price source interface. Simulated and real prices are two versions of it, and nothing else knows which is running.
- Use real prices when they are available and simulated ones otherwise. Always tell the client which source is running.
- Check every request and socket message with a zod schema, and every symbol with `findCompany`. Reject what doesn't match.
- Limit message size, and how many stocks one connection can follow.
- Register new routes inside the request limit in `server.ts`. Only `/health` and the socket are outside it.
- Clean up timers and subscriptions when a client disconnects.
- Keep API keys on the server. Never log them or send them to a client.
