import "dotenv/config";

import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import express from "express";

import { urlsTable } from "./db/schema";

const app = express();
const port = process.env.PORT || 3000;
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
	throw new Error("DATABASE_URL is not defined");
}

const db = drizzle(DATABASE_URL);

app.set("view engine", "hbs");
app.use(express.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
	const urls = await db.select().from(urlsTable);

	res.render("index", {
		urls: urls,
	});
});

app.post("/urls", async (req, res) => {
	await db.insert(urlsTable).values({
		full: req.body.full,
	});

	res.redirect("/");
});

app.get("/:short", async (req, res) => {
	const [url] = await db
		.select()
		.from(urlsTable)
		.where(eq(urlsTable.short, req.params.short));

	if (!url) return res.sendStatus(404);

	await db
		.update(urlsTable)
		.set({ clicks: url.clicks + 1 })
		.where(eq(urlsTable.id, url.id));

	res.redirect(url.full);
});

app.listen(port, () => {
	console.log(`Listening on port ${port}`);
});
