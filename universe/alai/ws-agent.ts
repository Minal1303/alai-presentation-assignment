import WebSocket from "ws";

const CreateSocket = ({
    path
}: {
    path: string
}) => {
    const socket = new WebSocket(path, {
        maxPayload: 100 * 1024 * 1024 * 1024
    });
    return socket;
}

const SendMessage = async ({
    socket,
    message
}: {
    socket: WebSocket,
    message: string
}) => {
    socket.on("open", () => {
        socket.send(message);
    });
};

const GetResponse = async ({
    socket
}: {
    socket: WebSocket
}) => {
    // return new Promise((resolve, reject) => {
    //     socket.on("message", (message) => {
    //         resolve(message);
    //     });
    // });
}

export const wsAgent = {
    CreateSocket,
    SendMessage,
    GetResponse
};