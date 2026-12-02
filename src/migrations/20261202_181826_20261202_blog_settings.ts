import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ADD COLUMN "blog_eyebrow" varchar DEFAULT 'Blog';
  ALTER TABLE "site_settings" ADD COLUMN "blog_heading" varchar NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "blog_lead" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN "blog_eyebrow";
  ALTER TABLE "site_settings" DROP COLUMN "blog_heading";
  ALTER TABLE "site_settings" DROP COLUMN "blog_lead";`)
}
