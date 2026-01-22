import dotenv from "dotenv";
import { neon } from "@neondatabase/serverless";

dotenv.config();

const db_url = process.env.DB_URL as string;

export const sql = neon(db_url);