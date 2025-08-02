import dotenv from "dotenv";
import { DataSource } from "typeorm";
import { User } from "../entities/UserEntity";
dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  logging: true,
  entities: [User],
});

export const connectDB = async () => {
  try {
    await AppDataSource.initialize();
    console.log("Database connected");
  } catch (error) {
    console.log("Error connecting to the Database", error);
    process.exit(1);
  }
};
