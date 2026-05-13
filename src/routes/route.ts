import { orderService } from '../service/order.service';
import type { Order, Req, Res } from '../types/type';
import { extractRequestInfo, sendResponse } from '../utility/sendResponse';

export const routeHandler = async (req: Req, res: Res) => {
    const { method, params, body } =
        await extractRequestInfo<Omit<Order, 'id'>>(req);
    const orderId = params[1]; //  /order/:id

    try {
        // GET ALL ORDERS: (get all orders)
        if (method === 'GET' && !orderId) {
            const orders = await orderService.get();
            sendResponse(
                res,
                { massage: 'Order received successfully!', data: orders },
                200,
            );
            return;
        }

        // GET SINGLE ORDER: (get order by id)
        if (method === 'GET' && orderId) {
            const order = await orderService.getById(orderId);
            sendResponse(
                res,
                {
                    massage: order
                        ? 'Order received successfully!'
                        : 'Order not yet',
                    data: order,
                    error: order ? false : true,
                },
                order ? 200 : 404,
            );
            return;
        }

        // POST ORDER: (one order create)
        if (method === 'POST' && body) {
            const newOrder = await orderService.create(body);
            sendResponse(
                res,
                {
                    massage: 'Now Order create successfully!',
                    data: newOrder,
                },
                201,
            );
            return;
        }

        // PUT ORDER: (update one order by id)
        if (method === 'PUT' && body && orderId) {
            const updateOrder = await orderService.update(orderId, body);
            sendResponse(
                res,
                {
                    massage: updateOrder
                        ? 'Order updated successfully!'
                        : 'No yet',
                    data: updateOrder,
                },
                updateOrder ? 201 : 404,
            );
            return;
        }

        // DELETE SINGLE ORDER: (delete order by id)
        if (method === 'DELETE' && orderId) {
            const deleted = await orderService.delete(orderId);
            sendResponse(
                res,
                {
                    massage: deleted
                        ? 'Order Deleted successfully!'
                        : 'Not Found!',
                    error: deleted ? false : true,
                },
                deleted ? 200 : 404,
            );
            return;
        }

        sendResponse(res, { massage: 'Not allowed' }, 405);
    } catch (error) {
        sendResponse(
            res,
            {
                massage:
                    error instanceof Error ? error.message : 'Server Error',
            },
            500,
        );
    }
};
