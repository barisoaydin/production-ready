import cors from "cors";
import express from "express";
import helmet from "helmet";
import fs from "fs";
import path from "path";
import routes from "./routes";
import { httpLogger } from "./config/logger";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware";

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(httpLogger);

const devPublicDir = path.join(process.cwd(), "src", "public");
const prodPublicDir = path.join(process.cwd(), "dist", "public");
const publicDir = fs.existsSync(prodPublicDir) ? prodPublicDir : devPublicDir;

app.use(express.static(publicDir));

app.get("/", (_req, res) => {
	res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/admin", (_req, res) => {
	res.sendFile(path.join(publicDir, "admin.html"));
});

app.use("/api/v1", routes);

app.use(notFoundHandler);
app.use(errorHandler);
