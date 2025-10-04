const server = http.createServer(async (req, res) => {
  /*  console.log("Request method:", req.method);
  console.log("Request url:", req.url);
  res.end("Hello from server!!!");*/
  if (req.method === "GET") {
    const content = await fs.readFile(path.join(basePath, "index.html"));
    res.setHeader("Content-Type", "text/html");
    res.writeHead(200);
    res.end(content);
  } else if (req.method === "POST") {
    const body = [];
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    req.on("data", (data) => {
      body.push(Buffer.from(data));
    });

    req.on("end", () => {
      const title = body.toString().split("=")[1].replaceAll("+", " ");
      console.log("End:", title);
      addNote(title);
      res.end(`Title = ${title}`);
    });
  }
});
