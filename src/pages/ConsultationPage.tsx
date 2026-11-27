import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Lock,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "../data/voltageData";
import { Reveal } from "../components/Reveal";

export interface ConsultationPrefill {
  serviceId?: string;
  vehicleName?: string;
  packageNotes?: string;
}

interface ConsultationPageProps {
  prefill?: ConsultationPrefill | null;
}

interface FormValues {
  name: string;
  email: string;
  vehicleType: string;
  requestedService: string;
  projectDescription: string;
  budgetRange: string;
  preferredContactMethod: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const BUDGET_RANGES = [
  "£5,000 – £15,000 (Illustrative)",
  "£15,000 – £40,000 (Illustrative)",
  "£40,000 – £90,000 (Illustrative)",
  "£90,000 – £160,000 (Illustrative)",
  "£160,000+ Full Bespoke Commission (Illustrative)",
];

const CONTACT_METHODS = [
  { id: "email", label: "Encrypted Email Dossier" },
  { id: "telephone", label: "Private Telephone Briefing" },
  { id: "video", label: "Studio Video Consultation" },
];

export const ConsultationPage: React.FC<ConsultationPageProps> = ({
  prefill,
}) => {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    vehicleType: prefill?.vehicleName || "",
    requestedService: prefill?.serviceId || SERVICE_CATEGORIES[0].id,
    projectDescription: prefill?.packageNotes || "",
    budgetRange: BUDGET_RANGES[1],
    preferredContactMethod: CONTACT_METHODS[0].label,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setValues((prev) => ({
      ...prev,
      vehicleType: prefill.vehicleName ?? prev.vehicleType,
      requestedService: prefill.serviceId ?? prev.requestedService,
      projectDescription: prefill.packageNotes ?? prev.projectDescription,
    }));
  }, [prefill]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Please enter a contact name (minimum 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = "Please enter a valid email address format.";
    }

    if (!data.vehicleType.trim() || data.vehicleType.trim().length < 3) {
      nextErrors.vehicleType =
        "Specify a vehicle platform or conceptual reference (e.g., Rear-Engine GT Coupe).";
    }

    if (!data.requestedService) {
      nextErrors.requestedService = "Select a primary studio discipline.";
    }

    if (
      !data.projectDescription.trim() ||
      data.projectDescription.trim().length < 20
    ) {
      nextErrors.projectDescription =
        "Provide a brief project scope (minimum 20 characters).";
    }

    if (!data.budgetRange) {
      nextErrors.budgetRange = "Select an illustrative budget tier.";
    }

    if (!data.preferredContactMethod) {
      nextErrors.preferredContactMethod = "Choose a preferred contact method.";
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    if (touched[field]) {
      setErrors(validate(updated));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(values));
  };

  const handleFillDemoData = () => {
    const sample: FormValues = {
      name: "Alex Mercer (Demo)",
      email: "demo.brief@voltage-concept.example",
      vehicleType: "Rear-Engine Track Coupe (VLT-01 Concept Study)",
      requestedService: "custom-builds",
      projectDescription:
        "Conceptual consultation for dry-prepreg satin carbon lower aero, 20/21-inch forged monoblock hardware, and a charcoal Alcantara cockpit re-trim.",
      budgetRange: BUDGET_RANGES[3],
      preferredContactMethod: CONTACT_METHODS[2].label,
    };
    setValues(sample);
    setErrors({});
    setTouched({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched: Partial<Record<keyof FormValues, boolean>> = {
      name: true,
      email: true,
      vehicleType: true,
      requestedService: true,
      projectDescription: true,
      budgetRange: true,
      preferredContactMethod: true,
    };
    setTouched(allTouched);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Generate purely local demonstration reference (zero network / storage)
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`VLT-DEMO-${randomCode}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setValues({
      name: "",
      email: "",
      vehicleType: "",
      requestedService: SERVICE_CATEGORIES[0].id,
      projectDescription: "",
      budgetRange: BUDGET_RANGES[1],
      preferredContactMethod: CONTACT_METHODS[0].label,
    });
    setErrors({});
    setTouched({});
  };

  const selectedServiceObj = SERVICE_CATEGORIES.find(
    (s) => s.id === values.requestedService
  );

  return (
    <div className="min-h-screen bg-[#07080A] pt-20 text-[#F2F4F7]">
      {/* Header */}
      <section className="studio-grid-bg border-b border-[#222630] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl animate-reveal">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-6 bg-[#D92525]" />
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#A3AAB5]">
                Studio Consultation // Demonstration Enquiry
              </span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] text-[#F2F4F7] sm:text-6xl">
              Commission Briefing.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3AAB5] sm:text-lg">
              Outline your target vehicle platform, engineering objectives, and
              aesthetic specification.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {submittedRef ? (
            /* LOCAL IN-MEMORY DEMONSTRATION CONFIRMATION DOSSIER */
            <div
              role="status"
              aria-live="polite"
              className="mx-auto max-w-3xl border border-[#222630] bg-[#101216] p-8 sm:p-12 animate-reveal"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#222630] pb-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-[#D92525]" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
                      Demonstration Brief Validated
                    </p>
                    <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#F2F4F7]">
                      Local Reference // {submittedRef}
                    </h2>
                  </div>
                </div>

                <span className="border border-[#222630] bg-[#07080A] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3AAB5]">
                  No Data Transmitted
                </span>
              </div>

              <div className="mt-6 border border-[#222630] bg-[#07080A] p-5 text-xs leading-relaxed text-[#A3AAB5]">
                <strong className="font-mono uppercase tracking-wider text-[#F2F4F7]">
                  Privacy Confirmation:
                </strong>{" "}
                This consultation workflow operates strictly as a client-side UI
                demonstration. None of the details below have been sent over the
                network, stored in cookies, or saved to any database.
              </div>

              <dl className="mt-8 divide-y divide-[#222630] border-y border-[#222630] text-sm">
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#646B78]">
                    Enquirer Name
                  </dt>
                  <dd className="text-[#F2F4F7] sm:col-span-2">{values.name}</dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#646B78]">
                    Email Format
                  </dt>
                  <dd className="font-mono text-xs text-[#F2F4F7] sm:col-span-2">
                    {values.email}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#646B78]">
                    Vehicle Platform
                  </dt>
                  <dd className="text-[#F2F4F7] sm:col-span-2">
                    {values.vehicleType}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#646B78]">
                    Primary Discipline
                  </dt>
                  <dd className="text-[#F2F4F7] sm:col-span-2">
                    {selectedServiceObj?.title || values.requestedService}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#646B78]">
                    Illustrative Budget
                  </dt>
                  <dd className="font-mono text-xs text-[#F2F4F7] sm:col-span-2">
                    {values.budgetRange}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#646B78]">
                    Preferred Channel
                  </dt>
                  <dd className="text-[#F2F4F7] sm:col-span-2">
                    {values.preferredContactMethod}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3">
                  <dt className="font-mono text-xs uppercase tracking-wider text-[#646B78]">
                    Project Scope
                  </dt>
                  <dd className="whitespace-pre-line text-xs leading-relaxed text-[#A3AAB5] sm:col-span-2">
                    {values.projectDescription}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 border border-[#2A2F3C] bg-[#181B22] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7] transition-colors hover:border-[#D92525]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#D92525]" />
                  <span>Clear &amp; Configure New Brief</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left Form Column (8 cols) */}
              <Reveal className="lg:col-span-8">
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="border border-[#222630] bg-[#101216] p-6 sm:p-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#222630] pb-6">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
                        Specification Form
                      </span>
                      <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-[#F2F4F7]">
                        Project Parameters
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={handleFillDemoData}
                      className="inline-flex items-center gap-2 border border-[#2A2F3C] bg-[#07080A] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A3AAB5] transition-colors hover:border-[#F2F4F7] hover:text-[#F2F4F7]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#D92525]" />
                      <span>Populate Demo Sample</span>
                    </button>
                  </div>

                  {/* Row 1: Name & Email */}
                  <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7]"
                      >
                        Name <span className="text-[#D92525]">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="off"
                        placeholder="e.g. Julian Vance"
                        value={values.name}
                        onChange={(e) =>
                          handleFieldChange("name", e.target.value)
                        }
                        onBlur={() => handleBlur("name")}
                        aria-invalid={Boolean(touched.name && errors.name)}
                        aria-describedby={
                          touched.name && errors.name ? "error-name" : undefined
                        }
                        className={`mt-2.5 w-full border bg-[#07080A] px-4 py-3.5 text-sm text-[#F2F4F7] placeholder-[#646B78] transition-colors focus:outline-none ${
                          touched.name && errors.name
                            ? "border-[#D92525]"
                            : "border-[#222630] focus:border-[#A3AAB5]"
                        }`}
                      />
                      {touched.name && errors.name && (
                        <p
                          id="error-name"
                          className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-[#E85858]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7]"
                      >
                        Email <span className="text-[#D92525]">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="off"
                        placeholder="client@example.com"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        onBlur={() => handleBlur("email")}
                        aria-invalid={Boolean(touched.email && errors.email)}
                        aria-describedby={
                          touched.email && errors.email
                            ? "error-email"
                            : undefined
                        }
                        className={`mt-2.5 w-full border bg-[#07080A] px-4 py-3.5 text-sm text-[#F2F4F7] placeholder-[#646B78] transition-colors focus:outline-none ${
                          touched.email && errors.email
                            ? "border-[#D92525]"
                            : "border-[#222630] focus:border-[#A3AAB5]"
                        }`}
                      />
                      {touched.email && errors.email && (
                        <p
                          id="error-email"
                          className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-[#E85858]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Vehicle Type */}
                  <div className="mt-6">
                    <label
                      htmlFor="enquiry-vehicle"
                      className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7]"
                    >
                      Vehicle Type / Platform{" "}
                      <span className="text-[#D92525]">*</span>
                    </label>
                    <input
                      id="enquiry-vehicle"
                      name="vehicleType"
                      type="text"
                      autoComplete="off"
                      placeholder="e.g. Rear-Engine GT Coupe, Mid-Engine V8, or Heritage Coupe"
                      value={values.vehicleType}
                      onChange={(e) =>
                        handleFieldChange("vehicleType", e.target.value)
                      }
                      onBlur={() => handleBlur("vehicleType")}
                      aria-invalid={Boolean(
                        touched.vehicleType && errors.vehicleType
                      )}
                      aria-describedby={
                        touched.vehicleType && errors.vehicleType
                          ? "error-vehicle"
                          : undefined
                      }
                      className={`mt-2.5 w-full border bg-[#07080A] px-4 py-3.5 text-sm text-[#F2F4F7] placeholder-[#646B78] transition-colors focus:outline-none ${
                        touched.vehicleType && errors.vehicleType
                          ? "border-[#D92525]"
                          : "border-[#222630] focus:border-[#A3AAB5]"
                      }`}
                    />
                    {touched.vehicleType && errors.vehicleType && (
                      <p
                        id="error-vehicle"
                        className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-[#E85858]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.vehicleType}</span>
                      </p>
                    )}
                  </div>

                  {/* Row 3: Requested Service Interactive Grid */}
                  <div className="mt-7">
                    <span className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7]">
                      Requested Service{" "}
                      <span className="text-[#D92525]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Requested studio service"
                      className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
                    >
                      {SERVICE_CATEGORIES.map((service) => {
                        const checked = values.requestedService === service.id;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            role="radio"
                            aria-checked={checked}
                            onClick={() =>
                              handleFieldChange("requestedService", service.id)
                            }
                            className={`flex flex-col justify-between border p-3.5 text-left transition-colors ${
                              checked
                                ? "border-[#D92525] bg-[#181B22]"
                                : "border-[#222630] bg-[#07080A] hover:border-[#3A404F]"
                            }`}
                          >
                            <span className="font-mono text-[10px] tracking-[0.18em] text-[#D92525]">
                              {service.index}
                            </span>
                            <span className="mt-1.5 font-display text-xs font-semibold uppercase tracking-wide text-[#F2F4F7]">
                              {service.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Row 4: Budget Range */}
                  <div className="mt-7">
                    <label
                      htmlFor="enquiry-budget"
                      className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7]"
                    >
                      Budget Range (Illustrative){" "}
                      <span className="text-[#D92525]">*</span>
                    </label>
                    <select
                      id="enquiry-budget"
                      name="budgetRange"
                      value={values.budgetRange}
                      onChange={(e) =>
                        handleFieldChange("budgetRange", e.target.value)
                      }
                      onBlur={() => handleBlur("budgetRange")}
                      className="mt-2.5 w-full border border-[#222630] bg-[#07080A] px-4 py-3.5 font-mono text-xs text-[#F2F4F7] focus:border-[#A3AAB5] focus:outline-none"
                    >
                      {BUDGET_RANGES.map((tier) => (
                        <option key={tier} value={tier} className="bg-[#07080A]">
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 5: Project Description */}
                  <div className="mt-7">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="enquiry-description"
                        className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7]"
                      >
                        Project Description{" "}
                        <span className="text-[#D92525]">*</span>
                      </label>
                      <span className="font-mono text-[10px] text-[#646B78]">
                        {values.projectDescription.trim().length} chars (min 20)
                      </span>
                    </div>
                    <textarea
                      id="enquiry-description"
                      name="projectDescription"
                      rows={5}
                      placeholder="Describe performance targets, exterior carbon preferences, forged wheel fitment, or cabin trim goals..."
                      value={values.projectDescription}
                      onChange={(e) =>
                        handleFieldChange("projectDescription", e.target.value)
                      }
                      onBlur={() => handleBlur("projectDescription")}
                      aria-invalid={Boolean(
                        touched.projectDescription && errors.projectDescription
                      )}
                      aria-describedby={
                        touched.projectDescription && errors.projectDescription
                          ? "error-description"
                          : undefined
                      }
                      className={`mt-2.5 w-full border bg-[#07080A] p-4 text-sm leading-relaxed text-[#F2F4F7] placeholder-[#646B78] transition-colors focus:outline-none ${
                        touched.projectDescription && errors.projectDescription
                          ? "border-[#D92525]"
                          : "border-[#222630] focus:border-[#A3AAB5]"
                      }`}
                    />
                    {touched.projectDescription && errors.projectDescription && (
                      <p
                        id="error-description"
                        className="mt-2 flex items-center gap-1.5 font-mono text-[11px] text-[#E85858]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.projectDescription}</span>
                      </p>
                    )}
                  </div>

                  {/* Row 6: Preferred Contact Method */}
                  <div className="mt-7">
                    <span className="block font-mono text-xs uppercase tracking-[0.16em] text-[#F2F4F7]">
                      Preferred Contact Method{" "}
                      <span className="text-[#D92525]">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Preferred contact method"
                      className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
                    >
                      {CONTACT_METHODS.map((method) => {
                        const active =
                          values.preferredContactMethod === method.label;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() =>
                              handleFieldChange(
                                "preferredContactMethod",
                                method.label
                              )
                            }
                            className={`border px-4 py-3 text-left font-mono text-xs transition-colors ${
                              active
                                ? "border-[#D92525] bg-[#181B22] text-[#F2F4F7]"
                                : "border-[#222630] bg-[#07080A] text-[#A3AAB5] hover:text-[#F2F4F7]"
                            }`}
                          >
                            {method.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Submit & Non-Collection Notice */}
                  <div className="mt-9 border-t border-[#222630] pt-6">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                      <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#646B78] sm:max-w-md">
                        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#A3AAB5]" />
                        <span>
                          Demonstration form only. Personal data is neither
                          collected, stored, nor transmitted to any external
                          server.
                        </span>
                      </p>

                      <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center gap-2.5 bg-[#D92525] px-8 py-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#B81D1D]"
                      >
                        <FileText className="h-4 w-4" />
                        <span>Validate &amp; Preview Brief</span>
                      </button>
                    </div>
                  </div>
                </form>
              </Reveal>

              {/* Right Studio Information Sidebar (4 cols) */}
              <Reveal delayMs={80} className="space-y-6 lg:col-span-4">
                <div className="border border-[#222630] bg-[#101216] p-7">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D92525]">
                    Consultation Protocol
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold uppercase tracking-tight text-[#F2F4F7]">
                    How Commissions Unfold
                  </h3>
                  <ol className="mt-5 space-y-4 border-t border-[#222630] pt-5 text-xs leading-relaxed text-[#A3AAB5]">
                    <li className="flex gap-3">
                      <span className="font-mono text-[#D92525]">01</span>
                      <span>
                        Initial vehicle suitability &amp; engineering target
                        review with lead studio specialist.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-[#D92525]">02</span>
                      <span>
                        Digital specification study, forged wheel offset math,
                        and physical hide/carbon swatch review.
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-[#D92525]">03</span>
                      <span>
                        Scheduled bay allocation, metrology intake scan, and
                        phased fabrication dossier.
                      </span>
                    </li>
                  </ol>
                </div>

                <div className="overflow-hidden border border-[#222630] bg-[#101216]">
                  <img
                    src="https://images.pexels.com/photos/17883975/pexels-photo-17883975.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                    alt="Bespoke steering wheel and studio interior detail"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A3AAB5]">
                      Conceptual Studio Info
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#646B78]">
                      VOLTAGE is a fictional brand showcase created by IAD Tech
                      Limited. Studio slots, addresses, and telephone lines are
                      intentionally omitted to uphold transparent portfolio
                      presentation.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
