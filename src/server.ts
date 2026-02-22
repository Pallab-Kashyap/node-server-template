import app from "./app.js";

const startServer = () => {
  try {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => console.log(`Server is running on port: ${PORT}`));
  } catch (error) {
    console.log(`ERROR: ${error}`);
    process.exit(1);
  }
};

startServer();
