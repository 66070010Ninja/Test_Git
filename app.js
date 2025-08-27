const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use((req, res, next) => {
  res.status(404).send('Sorry, we could not find that!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});