import { useId, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea"; placeholder?: string; required?: boolean };

type ContactUnderlineFormProps = {
  title?: string;
  fields?: Field[];
  servicesLabel?: string;
  services?: string[];
  button?: { text: string };
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_FIELDS: Field[] = [
  {
    name: "name",
    label: "Dealership Representative",
    placeholder: "Your name and role",
    required: true
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "",
    required: true
  },
  {
    name: "target_window",
    label: "Preferred Filming Window",
    placeholder: "e.g. Late Dec 2026 / Early Jan 2027"
  },
  {
    name: "notes",
    label: "Production & Facility Notes",
    type: "textarea",
    placeholder: "Confirm guest route preference or specific facility access notes...",
    required: true
  }
];

const DEFAULT_SERVICES = [
  "Option 2: Capture + Editing ($4,900)",
  "Option 1: Video Capture Only ($2,700)",
  "Schedule Alignment Call",
  "Custom Scope Request"
];

const ContactUnderlineForm = ({
  title = "Confirm Guest Route & Target Window",
  fields = DEFAULT_FIELDS,
  servicesLabel = "Select Investment Option",
  services = DEFAULT_SERVICES,
  button = { text: "Schedule Call & Confirm Window" },
  successText = "Proposal response received. We will align on dates shortly.",
  sendingText = "Submitting proposal response...",
  errorText = "Failed to send. Please try again.",
  ariaLabel,
  className,
}: ContactUnderlineFormProps) => {
  const formId = useId();
  const form = useSiteForm();
  const [active, setActive] = useState(0);

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex items-center gap-3 font-mono text-[length:var(--text-label)] uppercase text-muted-foreground">
            <span>07 / CONFIRMATION</span>
            <span>•</span>
            <span className="font-serif italic text-accent font-normal">Next Steps</span>
          </div>
          <JetexTitle heavy="CONFIRM GUEST ROUTE," serif="and target window" />
          <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground max-w-[28rem]">
            Could we set up a short call to confirm the guest route, filming conditions and target window? We can then align on the best capture approach before locking the production date.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ColorBlockReveal flow direction="right" colorClassName="bg-current" delay={0.1} className="rounded-[var(--radius-card)]" contentClassName="kit-card p-[clamp(1.5rem,3vw,2.5rem)] border border-border">
            <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2vw,1.75rem)]">
              {form.honeypot}
              {fields.map((field) => (
                <div key={field.name} className="flex flex-col gap-2">
                  <label htmlFor={`${formId}-${field.name}`} className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {field.required ? `${field.label} *` : field.label}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={3}
                      className="w-full resize-none border-b border-border bg-transparent pb-2 text-[length:var(--text-body-lg)] text-foreground outline-none transition-colors duration-300 focus:border-foreground placeholder:text-muted-foreground/60"
                    />
                  ) : (
                    <input
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      type={field.type ?? "text"}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full border-b border-border bg-transparent pb-2 text-[length:var(--text-body-lg)] text-foreground outline-none transition-colors duration-300 focus:border-foreground placeholder:text-muted-foreground/60"
                    />
                  )}
                </div>
              ))}

              {services.length > 0 && (
                <fieldset className="flex flex-col gap-3 pt-2">
                  <legend className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {servicesLabel}
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {services.map((service, i) => (
                      <button
                        key={`${service}-${i}`}
                        type="button"
                        aria-pressed={active === i}
                        onClick={() => setActive(i)}
                        className={cn(
                          "min-h-[2.5rem] whitespace-nowrap rounded-[var(--radius-button)] border px-4 font-mono text-xs uppercase tracking-wider transition-colors duration-300",
                          active === i
                            ? "border-accent bg-accent/15 text-accent font-semibold"
                            : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                        )}
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="service" value={services[active] ?? ""} />
                </fieldset>
              )}

              <div className="pt-4 flex flex-col gap-3">
                <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-primary min-h-[3.25rem] w-full lg:w-auto">
                  <span className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : button.text}</span>
                </button>
                {form.sent && (
                  <p role="status" className="font-mono text-xs text-accent">
                    {successText}
                  </p>
                )}
              </div>
            </form>
          </ColorBlockReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactUnderlineForm;
