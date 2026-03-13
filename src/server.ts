import { SERVER_CONFIG } from "./config/server-config";
import type { WebSocketData } from "./types";

import indexHtml from '../public/index.html';
import { generateUuid } from "./utils/generate-uuid";
import { handleGetParties, handleMessage } from "./handlers/message.handler";
import { partyService } from "./services/party-service";

export const createServer = () => {

    const server = Bun.serve<WebSocketData>({
        port: SERVER_CONFIG.PORT,
        routes: {
            '/': indexHtml,
        },

        fetch(req, server) {

            const clientId = generateUuid();

            const upgraded = server.upgrade(req, {
                data: { clientId },
            });

            if (!upgraded) return undefined;

            return new Response('Upgrade failed', { status: 500 });
        },
        websocket: {
            open(ws) {
                console.log(`WebSocket conectado ${ws.data.clientId}`)
                ws.subscribe(SERVER_CONFIG.DEFAULT_CHANNEL);

                const stringParties = JSON.stringify(handleGetParties())
                ws.send(stringParties)
            },
            message(ws, message: string) {
                // console.log(`WebSocket message received ${ws.data.clientId}: ${message}`);
                const response = handleMessage(message);
                const responseString = JSON.stringify(response);

                if (response.type === 'ERROR') {
                    ws.send(responseString);
                    return;
                }

                if (response.type === 'PARTIES_LIST') {
                    ws.send(responseString);
                    return;
                }

                ws.send(responseString); // enviar al emisor
                ws.publish(SERVER_CONFIG.DEFAULT_CHANNEL, responseString); // enviar a todos los suscriptores

            },
            close(ws, code, message) {
                console.log(`WebSocket desconectado ${ws.data.clientId}`)
                ws.unsubscribe(SERVER_CONFIG.DEFAULT_CHANNEL);
            },
        },
    });

    return server;
}

