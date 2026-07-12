// middleware => 

export async function json(request, responde) {
    const buffers = [];

    for await (const chunk of request) {
        buffers.push(chunk);
    }

    try {
        request.body = JSON.parse(Buffer.concat(buffers).toString());
    }
    catch {
        request.body = null;
    }
    setHeader("Content-type", "application/json")
}