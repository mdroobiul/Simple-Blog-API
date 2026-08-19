require('dotenv').config();

const { app, connectToDatabase, loggerMiddleware } = require("./app");

const PORT = process.env.PORT



app.listen(PORT, async () => {
    await connectToDatabase();
  console.log(`Server running on port ${PORT}`);
});

