// src/main.ts
import { serve } from '@hono/node-server';
import { Hono } from 'hono';

const app = new Hono();
console.log('test1');
console.log('test2');
console.log('test3');
console.log('test4');
console.log('test5');

app.get('/', (c) => {
    return c.text('Hello 3rcd.com!');
});

const port = 8080;
console.log(`Server is running on http://localhost:${port}`);

serve({
    fetch: app.fetch,
    port,
});
