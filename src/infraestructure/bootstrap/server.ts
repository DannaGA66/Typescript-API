import http from "http";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

export class ServerBoostrap {
  //propiedades
  private app!: express.Application;

  constructor(app: express.Application) {
    this.app = app;
  }

  init(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const server = http.createServer(this.app);
      const PORT = process.env.PORT || 4100;

      server
        .listen(PORT)
        .on("listening", () => {
          console.log(`Server is running on port: ${PORT}`);
          resolve(true);
        })
        .on("Error", (err) => {
          console.error(`Error starting server on port: ${PORT}`);
          reject(false);
        });
    });
  }
}
