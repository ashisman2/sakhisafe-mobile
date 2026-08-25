CREATE TABLE `device_registrations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`deviceId` varchar(128) NOT NULL,
	`platform` enum('ios','android') NOT NULL,
	`tokenCiphertext` text,
	`status` enum('active','revoked') NOT NULL DEFAULT 'active',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `device_registrations_id` PRIMARY KEY(`id`),
	CONSTRAINT `device_registrations_deviceId_unique` UNIQUE(`deviceId`)
);
--> statement-breakpoint
CREATE TABLE `location_capsules` (
	`id` varchar(36) NOT NULL,
	`incidentId` varchar(36) NOT NULL,
	`recipientScope` enum('trusted_contact','coordinator','police') NOT NULL,
	`ciphertext` text NOT NULL,
	`expiresAt` timestamp NOT NULL,
	`revokedAt` timestamp,
	`accessedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `location_capsules_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `safety_alerts` (
	`id` varchar(36) NOT NULL,
	`incidentId` varchar(36) NOT NULL,
	`recipientUserId` int,
	`channel` enum('in_app','push','police_referral') NOT NULL,
	`status` enum('queued','delivered','acknowledged','failed','revoked') NOT NULL DEFAULT 'queued',
	`acknowledgedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `safety_alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `safety_audit_events` (
	`id` int AUTO_INCREMENT NOT NULL,
	`incidentId` varchar(36),
	`actorUserId` int,
	`action` varchar(96) NOT NULL,
	`metadata` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `safety_audit_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `safety_incidents` (
	`id` varchar(36) NOT NULL,
	`publicId` varchar(40) NOT NULL,
	`userId` int NOT NULL,
	`status` enum('draft','unconfirmed','acknowledged','closed','expired','revoked') NOT NULL DEFAULT 'draft',
	`riskLevel` enum('green','amber','red') NOT NULL,
	`expiresAt` timestamp NOT NULL,
	`closedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `safety_incidents_id` PRIMARY KEY(`id`),
	CONSTRAINT `safety_incidents_publicId_unique` UNIQUE(`publicId`)
);
