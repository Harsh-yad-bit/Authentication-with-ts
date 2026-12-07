CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"first_name" varchar(45) NOT NULL,
	"last_name" varchar(45),
	"email" varchar(322) NOT NULL UNIQUE,
	"password" varchar(66),
	"salt" varchar(35),
	"created_at" timestamp DEFAULT now(),
	"update_at" timestamp
);
