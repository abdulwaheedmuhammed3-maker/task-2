const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname;
const mime = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml"};
const app = http.createServer(async (req,res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/iss") {
    try {
      const upstream = await fetch("https://api.wheretheiss.at/v1/satellites/25544", {signal:AbortSignal.timeout(8000),headers:{"Accept":"application/json"}});
      if (!upstream.ok) { res.writeHead(502,{"Content-Type":"application/json","Cache-Control":"no-store"}); res.end(JSON.stringify({error:"ISS data provider unavailable",status:upstream.status})); return; }
      const data = await upstream.json();
      res.writeHead(200,{"Content-Type":"application/json","Cache-Control":"no-store","Access-Control-Allow-Origin":"*"}); res.end(JSON.stringify(data)); return;
    } catch (error) { res.writeHead(502,{"Content-Type":"application/json","Cache-Control":"no-store"}); res.end(JSON.stringify({error:"Could not reach the ISS data provider"})); return; }
  }
  let pathname;
  try { pathname = decodeURIComponent(url.pathname); } catch { res.writeHead(400); res.end("Bad request"); return; }
  if (pathname === "/") pathname = "/index.html";
  const file = path.resolve(root, "." + pathname);
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403); res.end("Forbidden"); return; }
  fs.readFile(file,(err,body) => {
    if (err) { res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"}); res.end("Not found"); return; }
    res.writeHead(200,{"Content-Type":mime[path.extname(file)] || "application/octet-stream","Cache-Control":path.extname(file)===".html"?"no-store":"public, max-age=3600","X-Content-Type-Options":"nosniff"}); res.end(body);
  });
});
const port = Number(process.env.PORT || 3000);
app.listen(port,"0.0.0.0",() => console.log("OrbitWatch NG listening on " + port));
