import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 3000 });

wss.on("connection", function connection(ws) {
    console.log("New client connected");

    ws.on("error", console.error);

    ws.on("message", function message(data) {
        // ws.send(data.toString());
        // Todos los clientes //
        // wss.clients.forEach(function each(client) {
        //     if (client.readyState === WebSocket.OPEN) {
        //         client.send(data, { binary: false });
        //     }
        // });

        // Todos excluyendo el emisor //
        wss.clients.forEach(function each(client) {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: false });
            }
        });
    });

    ws.send("Hola desde el servidor");
});
