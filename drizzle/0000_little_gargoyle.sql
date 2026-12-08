CREATE TABLE "schema_version" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"version" timestamp with time zone DEFAULT now() NOT NULL,
	"description" timestamp with time zone DEFAULT now() NOT NULL
);
