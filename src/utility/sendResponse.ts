import { url } from 'node:inspector';
import type { Req, Res } from '../types/type';
import { resolve } from 'node:path';
import { rejects } from 'node:assert';

export const sendResponse = <T>(
    res: Res,
    { massage, data, error }: { massage: string; data?: T; error?: boolean },
    status: number,
): void => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(
        JSON.stringify({
            success: error ? false : true,
            massage: massage,
            data: error ? null : data,
        }),
    );
};

export const extractRequestInfo = async <T> (req: Req) => {
    const body = req.method === "POST" || req.method === "PUT" || req.method === "PATCH" ? await parseBody<T>(req): null
    const params = req.url?.split('/').filter(Boolean) ?? [];
    return {
        url: req.url ?? '/',
        method: req.method ?? undefined,
        params: params,
        body:body
    };
};

const parseBody = async <T>(req: Req): Promise<T | null> => {
    return new Promise((resolve, rejects) => {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                rejects(new Error('Invalid data'));
            }
        });
    });
};
