import { integer, pgTable, varchar } from "drizzle-orm/pg-core";
import { nanoid } from "nanoid";

export const urlsTable = pgTable("urls", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	full: varchar({ length: 255 }).notNull(),
	short: varchar({ length: 7 })
		.notNull()
		.unique()
		.$defaultFn(() => nanoid(7)),
	clicks: integer().notNull().default(0),
});
