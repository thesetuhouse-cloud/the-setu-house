CREATE TABLE "admin_login_attempts" (
	"ip_hash" text PRIMARY KEY NOT NULL,
	"window_start" bigint NOT NULL,
	"attempts" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "enquiries" (
	"id" text PRIMARY KEY NOT NULL,
	"created_at" bigint NOT NULL,
	"name" text NOT NULL,
	"work_email" text NOT NULL,
	"phone" text NOT NULL,
	"company" text NOT NULL,
	"designation" text NOT NULL,
	"interest" text NOT NULL,
	"requirements" text NOT NULL,
	"contact_method" text NOT NULL
);
--> statement-breakpoint
CREATE INDEX "enquiries_created" ON "enquiries" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "enquiries_sender" ON "enquiries" USING btree ("work_email","created_at");