CREATE TABLE `enquiries` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`name` text NOT NULL,
	`work_email` text NOT NULL,
	`phone` text NOT NULL,
	`company` text NOT NULL,
	`designation` text NOT NULL,
	`interest` text NOT NULL,
	`requirements` text NOT NULL,
	`contact_method` text NOT NULL
);
--> statement-breakpoint
CREATE INDEX `enquiries_created` ON `enquiries` (`created_at`);--> statement-breakpoint
CREATE INDEX `enquiries_sender` ON `enquiries` (`work_email`,`created_at`);