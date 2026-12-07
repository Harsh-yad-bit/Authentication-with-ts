import { integer, uuid, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";
export const userTable = pgTable("users", {
    id: uuid().primaryKey().defaultRandom(),
    firstName: varchar("first_name", { length: 45 }).notNull(),
    lastName: varchar("last_name", { length: 45 }),
    email: varchar("email", { length: 322 }).notNull().unique(),
    password: varchar("password", { length: 66 }),
    salt: varchar("salt"),
    refreshToken: varchar("refresh_token"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("update_at").$onUpdate(() => new Date())
});
//# sourceMappingURL=schema.js.map