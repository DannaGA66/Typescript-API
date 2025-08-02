import app from "./infraestructure/web/app";
import { ServerBoostrap } from "./infraestructure/bootstrap/server";

const server = new ServerBoostrap(app);

// const start = async () => {
//   try {
//     const instances = [server.init()];
//     await Promise.all(instances);
//   } catch (error) {
//     console.error("Error starting server:", error);
//   }
// };

// start();

(async () => {
  try {
    const instances = [server.init()];
    await Promise.all(instances);
  } catch (error) {
    console.error("Error starting server:", error);
  }
})();
