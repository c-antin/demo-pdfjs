import { serveDir, serveFile } from "@std/http/file-server";

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  if (url.pathname === "/") {
    return serveFile(req, "./index.html");
  }
  if (url.pathname.startsWith("/pdfjs/")) {
    return serveDir(req, { fsRoot: "pdfjs-5.4.624", urlRoot: "pdfjs" });
  }
  if (url.pathname === "/stream.pdf") {
    try {
      const file = await Deno.open("./Efficient Sparse Voxel Octrees.pdf", {
        read: true,
      });
      const stream = file.readable;
      return new Response(stream, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": "inline; filename=stream.pdf",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch (error) {
      console.error("Error opening file:", error);
      return new Response("Internal Server Error", { status: 500 });
    }
  }
  if (url.pathname === "/static.pdf") {
    try {
      const content = await Deno.readFile(
        "./Efficient Sparse Voxel Octrees.pdf",
      );
      return new Response(content, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": "inline; filename=static.pdf",
          "X-Content-Type-Options": "nosniff",
        },
      });
    } catch (error) {
      console.error("Error opening file:", error);
      return new Response("Internal Server Error", { status: 500 });
    }
  }
  if (url.pathname === "/range.pdf") {
    return serveFile(req, "./Efficient Sparse Voxel Octrees.pdf");
  }
  return new Response("Not Found", { status: 404 });
});
