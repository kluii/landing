import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_hero_showcase_columns_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_showcase_columns" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero_showcase_columns_cards" CASCADE;
  DROP TABLE "pages_blocks_hero_showcase_columns" CASCADE;
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DATA TYPE text;
  UPDATE "pages_blocks_hero" SET "showcase_type" = 'screenshot' WHERE "showcase_type" = 'board';
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DEFAULT 'screenshot'::text;
  DROP TYPE "public"."enum_pages_blocks_hero_showcase_type";
  CREATE TYPE "public"."enum_pages_blocks_hero_showcase_type" AS ENUM('screenshot', 'terminal', 'none');
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DEFAULT 'screenshot'::"public"."enum_pages_blocks_hero_showcase_type";
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DATA TYPE "public"."enum_pages_blocks_hero_showcase_type" USING "showcase_type"::"public"."enum_pages_blocks_hero_showcase_type";
  ALTER TABLE "site_settings" ALTER COLUMN "cloud_url" SET DEFAULT 'https://app.klui.fr';
  ALTER TABLE "site_settings" ALTER COLUMN "cloud_label" SET DEFAULT 'Open Klui Cloud';
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "showcase_screenshot_id" integer;
  ALTER TABLE "pages_blocks_feature_split" ADD COLUMN "visual_list_head_left" varchar;
  ALTER TABLE "pages_blocks_feature_split" ADD COLUMN "visual_list_head_right" varchar;
  ALTER TABLE "pages_blocks_hero" ADD CONSTRAINT "pages_blocks_hero_showcase_screenshot_id_media_id_fk" FOREIGN KEY ("showcase_screenshot_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_showcase_showcase_screenshot_idx" ON "pages_blocks_hero" USING btree ("showcase_screenshot_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_hero_showcase_columns_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta" varchar,
  	"tag" varchar
  );
  
  CREATE TABLE "pages_blocks_hero_showcase_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  ALTER TABLE "pages_blocks_hero" DROP CONSTRAINT "pages_blocks_hero_showcase_screenshot_id_media_id_fk";
  
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DEFAULT 'board'::text;
  DROP TYPE "public"."enum_pages_blocks_hero_showcase_type";
  CREATE TYPE "public"."enum_pages_blocks_hero_showcase_type" AS ENUM('board', 'terminal', 'none');
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DEFAULT 'board'::"public"."enum_pages_blocks_hero_showcase_type";
  ALTER TABLE "pages_blocks_hero" ALTER COLUMN "showcase_type" SET DATA TYPE "public"."enum_pages_blocks_hero_showcase_type" USING "showcase_type"::"public"."enum_pages_blocks_hero_showcase_type";
  DROP INDEX "pages_blocks_hero_showcase_showcase_screenshot_idx";
  ALTER TABLE "site_settings" ALTER COLUMN "cloud_url" DROP DEFAULT;
  ALTER TABLE "site_settings" ALTER COLUMN "cloud_label" SET DEFAULT 'Open cloud';
  ALTER TABLE "pages_blocks_hero_showcase_columns_cards" ADD CONSTRAINT "pages_blocks_hero_showcase_columns_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_showcase_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_showcase_columns" ADD CONSTRAINT "pages_blocks_hero_showcase_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_showcase_columns_cards_order_idx" ON "pages_blocks_hero_showcase_columns_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_showcase_columns_cards_parent_id_idx" ON "pages_blocks_hero_showcase_columns_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_showcase_columns_order_idx" ON "pages_blocks_hero_showcase_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_showcase_columns_parent_id_idx" ON "pages_blocks_hero_showcase_columns" USING btree ("_parent_id");
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "showcase_screenshot_id";
  ALTER TABLE "pages_blocks_feature_split" DROP COLUMN "visual_list_head_left";
  ALTER TABLE "pages_blocks_feature_split" DROP COLUMN "visual_list_head_right";`)
}
