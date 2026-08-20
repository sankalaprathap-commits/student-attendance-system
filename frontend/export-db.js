/* global process */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import * as XLSX from "xlsx";
import mongoose from "../backend/node_modules/mongoose/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Read MONGO_URI directly from backend/.env file (handle BOM)
const envPath = path.join(__dirname, "..", "backend", ".env");
let raw = fs.readFileSync(envPath, "utf8");
raw = raw.replace(/^\uFEFF/, "");

let MONGO_URI = "";
for (const line of raw.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (trimmed && !trimmed.startsWith("#")) {
    const eq = trimmed.indexOf("=");
    if (eq > 0) {
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim();
      if (key === "MONGO_URI") MONGO_URI = val;
    }
  }
}

console.log("MONGO_URI loaded (length:", MONGO_URI.length + ")");

const exportDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI, {
      serverSelectionTimeoutMS: 8000,
      dbName: "student-attendance-system",
    });

    console.log("MongoDB Connected:", conn.connection.host);
    const db = conn.connection.db;

    const collections = await db.listCollections().toArray();
    const workbook = XLSX.utils.book_new();

    for (const c of collections) {
      const name = c.name;
      const docs = await db.collection(name).find().toArray();
      if (docs.length === 0) {
        console.log(`- ${name}: 0 documents (skipped empty sheet)`);
        continue;
      }

      // Convert ObjectId & Date to readable strings
      const rows = docs.map((doc) => {
        const row = {};
        for (const [k, v] of Object.entries(doc)) {
          if (v instanceof mongoose.Types.ObjectId) {
            row[k] = v.toString();
          } else if (v instanceof Date) {
            row[k] = v.toISOString();
          } else if (v && typeof v === "object") {
            row[k] = JSON.stringify(v);
          } else {
            row[k] = v;
          }
        }
        return row;
      });

      const ws = XLSX.utils.json_to_sheet(rows);
      XLSX.utils.book_append_sheet(workbook, ws, name);
      console.log(`- ${name}: ${docs.length} documents exported`);
    }

    const outputPath = path.join(__dirname, "..", "database-export.xlsx");
    XLSX.writeFile(workbook, outputPath);
    console.log("\n✅ Excel file created at:", outputPath);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("ERROR:", error.message);
    process.exit(1);
  }
};

exportDB();
