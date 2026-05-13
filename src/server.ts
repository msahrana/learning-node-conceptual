import { createServer, type Server } from 'node:http';
import { sendResponse } from './utility/sendResponse';
import { routeHandler } from './routes/route';
import type { Req } from './types/type';

const server: Server = createServer(async (req, res) => {
    const url = req.url ?? '/';

    if (url === '/') {
        return sendResponse(res, { massage: 'Welcome to our server' }, 200);
    }

    if (url.startsWith('/order')) {
        await routeHandler(req as Req, res);
        return;
    }

    return sendResponse(res, { massage: 'Not Found!' }, 404);
});

const PORT = 5000;
server.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`);
});
