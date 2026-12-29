"use client";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, ChevronDown, LoaderCircle } from "lucide-react";
import { interests, blank, validate, limits, type Errors, type Field, type Interest } from "@/lib/enquiry";

const fields: {id: keyof Omit<typeof limits, "message">, label: string, type: string, auto: string}[] = [
  { id:"name", label:"Full name", type:"text", auto:"name" },
  { id:"email", label:"Work email", type:"email", auto:"email" },
  { id:"company", label:"Company", type:"text", auto:"organization" },
  { id:"phone", label:"Phone / WhatsApp", type:"tel", auto:"tel" },
];

export function EnquiryForm({interest}: {interest: Interest | ""}) {
  const [status, setStatus] = useState<"ready" | "sending" | "sent">("ready");
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [values, setValues] = useState({...blank, service: interest as string});
  const requestId = useRef("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const busy = status === "sending";

  function change(id: Field, value: string) {
    setValues(prev => ({ ...prev, [id]: value }));
    requestId.current = "";
    setErrors(prev => {
      const next = {...prev};
      delete next[id];
      if (id === "method" && !values.phone) delete next.phone;
      return next;
    });
    setProblem("");
  }
  function showErrors(next: Errors) {
    setErrors(next);
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const checked = validate(values);
    if (Object.keys(checked.errors).length) return showErrors(checked.errors);
    const website = new FormData(event.currentTarget).get("website");
    setProblem("");
    setStatus("sending");
    try {
      if (!requestId.current) requestId.current = crypto.randomUUID();
      const response = await fetch("/api/enquiries", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...checked.data, website, id:requestId.current}),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json() as { received?: boolean, errors?: Errors, error?: string };
      if (response.ok && result.received === true) {
        setStatus("sent");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (result.errors) showErrors(result.errors);
      else setProblem(result.error || "We couldn’t confirm receipt. Please try again.");
    } catch {
      setProblem("We couldn’t confirm receipt. Check your connection and try again. Your answers are still here.");
    }
    setStatus("ready");
  }
  function fieldError(id: Field): ReactNode {
    return errors[id] && <span id={id + "-error"} className="field-error">{errors[id]}</span>;
  }
  function control(id: Field) {
    return {
      name:id, id, value: values[id], "aria-invalid": !!errors[id],
      "aria-describedby": errors[id] ? id + "-error" : undefined,
      onChange:(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => change(id, e.target.value),
    };
  }

  if (status === "sent") return <div className="enquiry-card success" role="status">
    <span className="success-mark"><Check size={32} aria-hidden="true"/></span>
    <h2 ref={successRef} tabIndex={-1}>Enquiry received.</h2>
    <p>Thank you, {values.name.trim()}. We’ll review your goals and reach out via {values.method === "Email" ? "email at " + values.email : values.method + " at " + values.phone} to set up a call.</p>
    <a href="/" className="button primary">Back to home</a>
  </div>;

  return <form method="post" onSubmit={submit} className="enquiry-card" noValidate ref={formRef} aria-label="Send an enquiry" aria-busy={busy}>
    <div className="form-header"><h2>Quick enquiry</h2><p><span aria-hidden="true">*</span> Required</p></div>
    <fieldset disabled={busy} className="form-grid">
      <legend className="sr-only">Your information</legend>
      {fields.map(({id, label, type, auto}) => {
        const needsPhone = values.method === "Phone" || values.method === "WhatsApp";
        const required = id === "name" || id === "email" || (id === "phone" && needsPhone);
        return <div className="field" key={id}>
          <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
          <input {...control(id)} type={type} autoComplete={auto} required={required} maxLength={limits[id]}/>
          {fieldError(id)}
        </div>;
      })}
      <fieldset className="field contact-choice wide">
        <legend>Preferred contact method <span aria-hidden="true">*</span></legend>
        <div>
          {["Email", "WhatsApp", "Phone"].map(method => <label key={method}>
            <input type="radio" name="method" value={method} checked={values.method === method}
              required onChange={() => change("method", method)}/>{method}
          </label>)}
        </div>
        {fieldError("method")}
      </fieldset>
      <div className="field wide">
        <label htmlFor="service">What do you need help with? <span aria-hidden="true">*</span></label>
        <div className="select-wrap">
          <select {...control("service")} required>
            <option value="">Choose an option</option>
            {Object.entries(interests).map(([value,name]) => <option key={value} value={value}>{name}</option>)}
          </select>
          <ChevronDown aria-hidden="true" size={18}/>
        </div>
        {fieldError("service")}
      </div>
      <div className="field wide">
        <label htmlFor="message">Your goal and where you are stuck <span aria-hidden="true">*</span></label>
        <textarea {...control("message")} rows={3} minLength={10} maxLength={limits.message} required
          placeholder="Share your goal and where you are stuck. We’ll discuss whether we’re the right fit and what an engagement could look like."/>
        {fieldError("message")}
      </div>
      <label className="trap" aria-hidden="true">Leave this empty <input name="website" tabIndex={-1} autoComplete="off"/></label>
    </fieldset>
    {problem && <p role="alert" className="form-error">{problem}</p>}
    {Object.keys(errors).length > 0 && <p className="sr-only" role="alert">Please check the highlighted fields.</p>}
    <div className="submission">
      <p>We reply within one business day.</p>
      <button type="submit" className="button primary" disabled={busy}>
        {busy && <LoaderCircle className="spin" aria-hidden="true"/>}{busy ? "Sending…" : "Send enquiry"}
      </button>
    </div>
  </form>;
}
