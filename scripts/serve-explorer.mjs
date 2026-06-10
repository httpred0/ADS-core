import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(".");
const distRoot = resolve("packages/ui-next/mui-explorer/dist");
const port = Number(process.env.PORT ?? 4173);

const mime = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

function fileFor(url) {
  const pathname = new URL(url, `http://localhost:${port}`).pathname;
  const requested =
    pathname === "/" ||
    pathname === "/packages/ui-next/explorer/" ||
    pathname === "/packages/ui-next/explorer/index.html"
      ? "/index.html"
      : pathname;
  const file = normalize(join(distRoot, decodeURIComponent(requested)));
  return file.startsWith(distRoot) ? file : null;
}

createServer((request, response) => {
  const file = fileFor(request.url ?? "/");

  if (!file || !existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "cache-control": "no-store",
    "content-type": mime[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(port, () => {
  console.log(`Explorer running at http://localhost:${port}/packages/ui-next/explorer/`);
});
