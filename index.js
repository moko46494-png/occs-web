const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<!DOCTYPE html>
<html>
<head><title>Security Assessment</title></head>
<body style="font-family:sans-serif;text-align:center;padding:50px;">
  <h1>Subdomain Takeover — Proof of Concept</h1>
  <p><strong>Target:</strong> funnels.1clickcampaign.com</p>
  <p><strong>Service:</strong> Render (occs-web.onrender.com)</p>
  <p><em>Authorized security assessment — no harmful content served.</em></p>
</body>
</html>`);
});
server.listen(process.env.PORT || 10000);
