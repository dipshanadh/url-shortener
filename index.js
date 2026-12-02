import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "hbs");
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
	// hardcoded for now
	const urls = [
		{
			full: "https://example.com/getting-started-with-prisma",
			short: "prs-start",
			clicks: 42,
		},
		{
			full: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
			short: "xyz",
			clicks: 128,
		},
		{
			full: "https://nodejs.org/en/docs",
			short: "node-docs",
			clicks: 0,
		},
		{
			full: "https://www.postgresql.org/docs/",
			short: "abc",
			clicks: 15,
		},
		{
			full: "https://expressjs.com/",
			short: "exp-guide",
			clicks: 309,
		},
	];

	res.render("index", {
		urls: urls,
	});
});

app.post("/urls", (req, res) => {
	console.log(req.body);

	res.redirect("/");
});

app.get("/:url", (req, res) => {
	const url = null; //  will define later

	if (!url) return res.sendStatus(404);

	res.redirect(url.full);
});

app.listen(port, () => {
	console.log(`Listening on port ${port}`);
});
