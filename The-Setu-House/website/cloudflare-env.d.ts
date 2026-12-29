declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    ENQUIRY_OWNER_EMAIL?: string;
    BUCKET?: R2Bucket;
    AIRTABLE_ACCESS_TOKEN?: string;
    AIRTABLE_BASE_ID?: string;
    AIRTABLE_TABLE_NAME?: string;
  }
}
