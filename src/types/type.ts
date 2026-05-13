import type { IncomingMessage, ServerResponse } from 'node:http';
// import data from '../database/db.json' with { type: 'json' };    // It is new tricky method

// export type Order = (typeof data)[number];   // It is new tricky method

export type Method = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
export type Res = ServerResponse;
export type Req = IncomingMessage & {
    method: Method;
};

export interface Order {
    id: string;
    customer: string;
    quantity: number;
    food: string;
    price: number;
}
