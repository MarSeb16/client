const express = require('express');
const app = express();

app.get('/ping', (req, res) => {
  res.send("pong");
});

app.listen(3005, () => console.log("test OK on port 3005"));
