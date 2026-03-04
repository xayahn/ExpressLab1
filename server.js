const express = require('express');
const app = express();
const PORT = 3000;

const logger = require('./middleware/logger');
const studentRoutes = require('./routes/studentRoutes');

app.use(logger);
app.use('/api/students', studentRoutes);
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.url}' not found on this server.`,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});