import app from "./app.js";
import getEnv from "./utils/getEvn.js";

const startServer = () => {
  try {
    const PORT = getEnv("PORT") || 3000;

    app.listen(PORT, () => console.log(`Server is running on port: ${PORT}`));
  } catch (error) {
    console.log(`ERROR: ${error}`);
    process.exit(1);
  }
};

startServer();
