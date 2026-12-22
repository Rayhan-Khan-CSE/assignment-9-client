
const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL;
async function proxyRequest(request, { params }) {
    try {
        if (!BACKEND_URL) {
            return Response.json(
                { success: false, message: "Backend URL is missing!" },
                { status: 500 }
            );
        }
        const { path } = await params;
        const targetURL =
            `${BACKEND_URL}/${path.map(encodeURIComponent).join("/")}` +
            new URL(request.url).search;
        const headers = new Headers(request.headers);
        headers.delete("host");
        headers.delete("content-length");
        headers.delete("accept-encoding");
        const body =
            request.method === "GET" || request.method === "HEAD"
                ? undefined
                : await request.arrayBuffer();
        const backendResponse = await fetch(targetURL, {
            method: request.method,
            headers,
            body,
            cache: "no-store",
            redirect: "manual",
        });
        const responseHeaders = new Headers(backendResponse.headers);
        responseHeaders.delete("content-encoding");
        responseHeaders.delete("transfer-encoding");
        responseHeaders.delete("content-length");
        return new Response(await backendResponse.arrayBuffer(), {
            status: backendResponse.status,
            headers: responseHeaders,
        });
    } catch (error) {
        console.error("Backend proxy error:", error);
        return Response.json(
            {
                success: false,
                message: "Unable to connect to backend!",
            },
            { status: 500 }
        );
    }
}
export const GET = proxyRequest;
export const POST = proxyRequest;
export const PUT = proxyRequest;
export const PATCH = proxyRequest;
export const DELETE = proxyRequest;
