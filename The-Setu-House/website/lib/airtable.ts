import type { Details } from "./enquiry";

export type AirtableConfig = {
  accessToken: string;
  baseId: string;
  tableName: string;
};

export type AirtableEnvironment = {
  AIRTABLE_ACCESS_TOKEN?: string;
  AIRTABLE_BASE_ID?: string;
  AIRTABLE_TABLE_NAME?: string;
};

export function airtableConfig(env: AirtableEnvironment): AirtableConfig | null {
  if (!env.AIRTABLE_ACCESS_TOKEN) return null;
  return {
    accessToken: env.AIRTABLE_ACCESS_TOKEN,
    baseId: env.AIRTABLE_BASE_ID || "appZznKgRkf8BXT6O",
    tableName: env.AIRTABLE_TABLE_NAME || "Enquiry Management CRM",
  };
}

export async function createAirtableEnquiry(
  config: AirtableConfig,
  submissionId: string,
  createdAt: number,
  data: Details,
) {
  const url = `https://api.airtable.com/v0/${encodeURIComponent(config.baseId)}/${encodeURIComponent(config.tableName)}`;
  const search = new URL(url);
  search.searchParams.set("maxRecords", "1");
  search.searchParams.set("filterByFormula", `{Submission ID}="${submissionId}"`);
  const existing = await fetch(search, {
    headers: { Authorization: `Bearer ${config.accessToken}` },
  });
  if (!existing.ok) {
    const detail = await existing.text();
    throw new Error(`Airtable returned ${existing.status}: ${detail.slice(0, 500)}`);
  }
  const existingResult = await existing.json() as { records?: unknown[] };
  if (existingResult.records?.length) return;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      records: [{
        fields: {
          "Submission ID": submissionId,
          "Submitted At": new Date(createdAt).toISOString(),
          "Name": data.name,
          "Work Email": data.email,
          "Phone": data.phone,
          "Company": data.company,
          "Designation": data.role,
          "Interest": data.service,
          "Requirements": data.message,
          "Contact Method": data.method,
        },
      }],
      typecast: true,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Airtable returned ${response.status}: ${detail.slice(0, 500)}`);
  }
}
