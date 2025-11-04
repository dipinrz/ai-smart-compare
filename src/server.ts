import app from "./app";
import { AppDataSource } from "./config/data-source";

const PORT = 4000;

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected!");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.log("❌ Database connection error:", error));
