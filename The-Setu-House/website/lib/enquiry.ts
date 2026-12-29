// Shared by the form and its server endpoint. Only these fields reach storage.
export const interests = {
  "personal-branding": "Personal branding and public presence",
  "client-acquisition": "Client acquisition and business growth",
  b2b: "Client acquisition for B2B",
  b2c: "Customer acquisition for B2C",
  both: "Both personal branding and client acquisition",
  explore: "Help me decide where to start",
} as const;

export type Interest = keyof typeof interests;
export function isInterest(value: unknown): value is Interest {
  return typeof value === "string" && Object.hasOwn(interests, value);
}

export const blank = {
  name: "", email: "", company: "", role: "", phone: "",
  service: "", message: "", method: "Email",
};
export type Details = typeof blank;
export type Field = keyof Details;
export type Errors = Partial<Record<Field, string>>;
export const limits = {
  name: 100, email: 254, company: 160, role: 120, phone: 32, message: 2000,
};

export function validate(input: Partial<Record<Field, unknown>>) {
  const data = { ...blank };
  for (const key of Object.keys(data) as Field[]) {
    const value = input[key];
    data[key] = typeof value === "string" ? value.trim() : "";
  }
  const errors: Errors = {};
  if (!data.name || !/\p{L}/u.test(data.name)) errors.name = "Enter your name.";
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/u.test(data.email)) {
    errors.email = "Enter a valid work email with a domain.";
  }
  if (!["Email", "Phone", "WhatsApp"].includes(data.method)) errors.method = "Choose email, phone or WhatsApp.";
  if (!data.phone && (data.method === "Phone" || data.method === "WhatsApp")) {
    errors.phone = "Add a phone number so we can reach you.";
  }
  if (data.phone && (!/^\+?[\d\s().-]+$/.test(data.phone) ||
      !/^\d{7,15}$/.test(data.phone.replace(/\D/g, "")))) {
    errors.phone = "Use a valid phone number with 7 to 15 digits.";
  }
  if (!isInterest(data.service)) errors.service = "Select a service or ask us to help you decide.";
  if (data.message.length < 10) errors.message = "Tell us a little more about your goal (at least 10 characters).";
  for (const key of Object.keys(limits) as (keyof typeof limits)[]) {
    if (data[key].length > limits[key]) errors[key] = `Use at most ${limits[key]} characters.`;
    if (key !== "message" && /[\r\n\u0000]/u.test(data[key])) errors[key] = "Use a single line.";
  }
  data.email = data.email.toLowerCase();
  return { data, errors };
}
