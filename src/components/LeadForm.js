
"use client";

import { useEffect, useId, useRef, useState } from "react";

/* ==========================================
   ZOHO CONFIGURATION
========================================== */

const ZOHO_ACTION =
  "https://forms.zohopublic.in/pfecglobal/form/YourStudyAbroadJourneyinAustraliaStartsHere/formperma/EilJGAaCzBhiWnESj6_KoNKX8RQEpFeygBMLRHBTQrk/htmlRecords/submit";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

/* ==========================================
   ZOHO DROPDOWN FIELDS
   EXACT FIELD NAMES AND OPTIONS
========================================== */

const SELECTS = [
  {
    name: "Dropdown7",
    label: "Your Nearest PFEC Office",
    options: [
      "Dhanmondi",
      "Banani",
      "Uttara",
      "Chattogram",
    ],
    full: false,
  },
  {
    name: "Dropdown3",
    label: "Your Preferred Study Year",
    options: [
      "2027",
      "2028",
      "2029",
      "2030",
    ],
    full: false,
  },
  {
    name: "Dropdown5",
    label: "Your Preferred Study Level",
    options: [
      "Under Graduate",
      "Post Graduate",
    ],
    full: false,
  },
  {
    name: "Dropdown2",
    label: "English Language Test Status",
    options: [
      "I have the scores available",
      "My exams are scheduled or waiting for results",
      "I have not appeared for any exams",
      "I am planning to reappear soon",
    ],
    full: false,
  },
  {
    name: "Dropdown6",
    label: "Preferred Study Intake",
    options: [
      "Not Yet Decided",
      "Q1 (Jan - Mar)",
      "Q2 (Apr - Jun)",
      "Q3 (Jul - Sep)",
      "Q4 (Oct - Dec)",
    ],
    full: false,
  },
  {
    name: "Dropdown4",
    label: "How do you plan to fund your studies?",
    options: [
      "I have my own funds",
      "My parents will fund my studies",
      "My siblings/relatives will fund my studies",
      "I don't have any fund",
    ],
    full: true,
  },
  {
    name: "Dropdown",
    label: "What is your highest completed qualification?",
    options: [
      "SSC / O Levels",
      "HSC / A Levels",
      "Diploma",
      "Bachelor’s Degree",
      "Master’s Degree",
      "Professional Certification",
      "Others",
    ],
    full: true,
  },
  {
    name: "Dropdown8",
    label: "Latest Education Score",
    options: [
      "CGPA 3.7 - 4.0",
      "CGPA 3.0 - 3.6",
      "CGPA 2.5 - 2.9",
      "Below CGPA 2.5",
      "Awaiting Results",
      "Others",
    ],
    full: false,
  },
  {
    name: "Dropdown9",
    label: "Education Budget",
    options: [
      "Less than 10 lac BDT",
      "Within 20 lac BDT",
      "Within 50 lac BDT",
      "50 lac and Above",
    ],
    full: false,
  },
];

/* ==========================================
   INPUT STYLING
========================================== */

const inputBase = `
  block h-[46px]
  w-full min-w-0
  rounded-[10px]
  border px-3
  text-[13px]
  text-[#252535]
  outline-none
  transition-all duration-200
  placeholder:text-[#999BAA]
`;

const inputNormal = `
  border-[#D7D8E5]
  bg-white
  focus:border-[#1D297C]
  focus:ring-2
  focus:ring-[#1D297C]/10
`;

const inputError = `
  border-[#E84B37]
  bg-[#FFF5F3]
  focus:border-[#E84B37]
  focus:ring-2
  focus:ring-[#E84B37]/15
`;

/* ==========================================
   VALIDATION RULES
========================================== */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PHONE_REGEX = /^1[3-9]\d{8}$/;

/* ==========================================
   BANGLADESH PHONE NUMBER NORMALISATION
========================================== */

function normalizePhone(value) {
  let digits = String(value ?? "").replace(/\D/g, "");

  /* REMOVE INTERNATIONAL PREFIX */

  if (digits.startsWith("00880")) {
    digits = digits.slice(5);
  } else if (digits.startsWith("880")) {
    digits = digits.slice(3);
  }

  /* REMOVE LEADING ZERO */

  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }

  return digits;
}

/* ==========================================
   FIELD VALIDATION
========================================== */

function validateField(name, value) {
  const text = String(value ?? "").trim();

  /* EMAIL VALIDATION */

  if (name === "Email") {
    if (!text) {
      return "Email address is required.";
    }

    if (!EMAIL_REGEX.test(text)) {
      return "Please enter a valid email address.";
    }

    return "";
  }

  /* BANGLADESH MOBILE VALIDATION */

  if (name === "PhoneNumber_countrycode") {
    if (!text) {
      return "Phone number is required.";
    }

    if (!PHONE_REGEX.test(normalizePhone(text))) {
      return "Please enter a valid Bangladesh mobile number.";
    }

    return "";
  }

  /* DROPDOWN VALIDATION */

  const field = SELECTS.find(
    (item) => item.name === name
  );

  if (field && !field.options.includes(text)) {
    return `Please select ${field.label.toLowerCase()}.`;
  }

  return "";
}

/* ==========================================
   FIELD LABEL
========================================== */

function FieldLabel({
  htmlFor,
  children,
  required = false,
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="
        mb-2 block
        text-[13px]
        font-semibold
        leading-5
        text-[#111827]
      "
    >
      {children}

      {required && (
        <span
          aria-hidden="true"
          className="ml-1 text-[#E84B37]"
        >
          *
        </span>
      )}
    </label>
  );
}

/* ==========================================
   REUSABLE TEXT FIELD
========================================== */

function TextField({
  id,
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
  fieldType,
  required = false,
  error,
  onChange,
}) {
  return (
    <div className="w-full min-w-0">

      {/* FIELD LABEL */}

      <FieldLabel
        htmlFor={id}
        required={required}
      >
        {label}
      </FieldLabel>

      {/* INPUT FIELD */}

      <input
        id={id}
        name={name}
        type={type}
        fieldtype={fieldType}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={255}
        required={required}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`
          ${inputBase}
          ${error ? inputError : inputNormal}
        `}
      />
    </div>
  );
}

/* ==========================================
   REUSABLE SELECT FIELD
========================================== */

function SelectField({
  id,
  name,
  label,
  options,
  full = false,
  error,
  onChange,
}) {
  return (
    <div
      className={`
        w-full min-w-0
        ${full ? "sm:col-span-2" : ""}
      `}
    >
      {/* FIELD LABEL */}

      <FieldLabel
        htmlFor={id}
        required
      >
        {label}
      </FieldLabel>

      {/* SELECT CONTAINER */}

      <div className="relative">
        <select
          id={id}
          name={name}
          defaultValue="-Select-"
          required
          onChange={onChange}
          aria-invalid={Boolean(error)}
          className={`
            ${inputBase}
            ${error ? inputError : inputNormal}
            cursor-pointer
            appearance-none pr-8
          `}
        >
          {/* DEFAULT OPTION */}

          <option
            value="-Select-"
            disabled
          >
            Select an option
          </option>

          {/* ZOHO OPTIONS */}

          {options.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>

        {/* DROPDOWN ARROW */}

        <svg
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="
            pointer-events-none
            absolute right-3
            top-1/2 size-4
            -translate-y-1/2
            text-[#E84B37]
          "
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}

/* ==========================================
   MAIN LEAD FORM COMPONENT
========================================== */

export default function LeadForm({
  submitLabel = "Sign Me Up",
  showHeading = false,
}) {
  const uid = useId();

  const formRef = useRef(null);

  const submittingRef = useRef(false);

  const [activeError, setActiveError] =
    useState(null);

  const [status, setStatus] =
    useState("idle");

  const fieldId = (name) => `${uid}-${name}`;

  const hasError = (name) =>
    activeError?.name === name;

  /* ==========================================
     UTM AND REFERRER TRACKING
  ========================================== */

  useEffect(() => {
    const form = formRef.current;

    if (!form) return;

    const params = new URLSearchParams(
      window.location.search
    );

    /* UTM PARAMETERS */

    const values = Object.fromEntries(
      UTM_KEYS.map((key) => [
        key,
        params.get(key) || "",
      ])
    );

    /* GOOGLE CLICK ID */

    values.zc_gad =
      params.get("gclid") || "";

    /* REFERRER TRACKING */

    values.zf_referrer_name =
      document.referrer || "";

    /* UPDATE ZOHO HIDDEN FIELDS */

    Object.entries(values).forEach(
      ([key, value]) => {
        const field =
          form.elements.namedItem(key);

        if (field) {
          field.value = value;
        }
      }
    );

    /* RESET SUBMIT STATUS ON BACK NAVIGATION */

    const reset = () => {
      submittingRef.current = false;
      setStatus("idle");

      const phone = form.elements.namedItem(
        "PhoneNumber_countrycode"
      );

      if (phone) {
        phone.value = normalizePhone(phone.value);
      }
    };

    window.addEventListener("pageshow", reset);

    return () => {
      window.removeEventListener(
        "pageshow",
        reset
      );
    };
  }, []);

  /* ==========================================
     CLEAR FIELD ERROR WHEN CORRECTED
  ========================================== */

  function handleFieldChange(event) {
    const { name, value } =
      event.currentTarget;

    if (activeError?.name !== name) {
      return;
    }

    const message = validateField(
      name,
      value
    );

    setActiveError(
      message
        ? { name, message }
        : null
    );

    if (!message) {
      setStatus("idle");
    }
  }

  /* ==========================================
     BANGLADESH PHONE INPUT
  ========================================== */

  function handlePhoneChange(event) {
    const input = event.currentTarget;

    input.value = normalizePhone(
      input.value
    );

    handleFieldChange(event);
  }

  /* ==========================================
     FORM SUBMISSION AND VALIDATION
  ========================================== */

  function onSubmit(event) {
    event.preventDefault();

    /* PREVENT DUPLICATE SUBMISSION */

    if (submittingRef.current) {
      return;
    }

    const form = event.currentTarget;

    /* REQUIRED ZOHO FIELDS */

    const names = [
      "Email",
      "PhoneNumber_countrycode",
      ...SELECTS.map((field) => field.name),
    ];

    /* VALIDATE ALL REQUIRED FIELDS */

    for (const name of names) {
      const field =
        form.elements.namedItem(name);

      const message = validateField(
        name,
        field?.value
      );

      if (message) {
        setActiveError({
          name,
          message,
        });

        setStatus("invalid");

        /* FOCUS FIRST INVALID FIELD */

        field?.focus();

        return;
      }
    }

    /* CLEAR PREVIOUS ERRORS */

    setActiveError(null);

    /* SET SUBMISSION STATUS */

    submittingRef.current = true;

    setStatus("sending");

    /* FORMAT BANGLADESH PHONE NUMBER */

    const phone = form.elements.namedItem(
      "PhoneNumber_countrycode"
    );

    const originalPhone = phone.value;

    phone.value =
      `+880${normalizePhone(phone.value)}`;

    /* NATIVE ZOHO FORM SUBMISSION */

    try {
      HTMLFormElement.prototype.submit.call(
        form
      );
    } catch {
      phone.value = originalPhone;

      submittingRef.current = false;

      setStatus("idle");

      setActiveError({
        name: "submission",
        message:
          "Unable to submit the form. Please try again.",
      });
    }
  }

  /* ==========================================
     FORM MARKUP
  ========================================== */

  return (
    <section
      className="
        relative
        w-full min-w-0
        bg-transparent
        font-montserrat
      "
    >
      {/* OPTIONAL ZOHO FORM HEADING */}

      {showHeading && (
        <div className="mb-5 text-center">

          <h2
            className="
              font-display
              text-[26px]
              font-normal uppercase
              leading-tight
              text-[#1005A8]
            "
          >
            Your Study Abroad Journey in
            Australia Starts Here!
          </h2>

          <p
            className="
              mt-2 text-[13px]
              leading-relaxed
              text-[#343434]
            "
          >
            Join PFEC Global’s Australia
            Education Expo on,
            <br />

            Saturday, 23rd January 2027
            <br />

            10:30 AM to 5:00 PM
            <br />

            The Westin Dhaka
          </p>
        </div>
      )}

      {/* MAIN ZOHO FORM */}

      <form
        ref={formRef}
        action={ZOHO_ACTION}
        name="form"
        id={`${uid}-pfec-registration-form`}
        method="POST"
        acceptCharset="UTF-8"
        encType="multipart/form-data"
        noValidate
        onSubmit={onSubmit}
        aria-busy={status === "sending"}
        className="
          flex w-full min-w-0
          flex-col gap-5
        "
      >
        {/* ==================================
            ZOHO HIDDEN FIELDS
        ================================== */}

        <input
          type="hidden"
          name="zf_referrer_name"
          defaultValue=""
        />

        <input
          type="hidden"
          name="zf_redirect_url"
          defaultValue=""
        />

        <input
          type="hidden"
          name="zc_gad"
          defaultValue=""
        />

        {/* UTM HIDDEN FIELDS */}

        {UTM_KEYS.map((name) => (
          <input
            key={name}
            type="hidden"
            name={name}
            defaultValue=""
          />
        ))}

        {/* ==================================
            FORM GRID
        ================================== */}

        <div
          className="
            grid w-full
            grid-cols-1
            gap-x-4
            gap-y-[18px]
            sm:grid-cols-2
          "
        >
          {/* FIRST NAME */}

          <TextField
            id={fieldId("Name_First")}
            name="Name_First"
            label="First Name"
            placeholder="Enter First Name"
            autoComplete="given-name"
            fieldType="7"
          />

          {/* LAST NAME */}

          <TextField
            id={fieldId("Name_Last")}
            name="Name_Last"
            label="Last Name"
            placeholder="Enter Last Name"
            autoComplete="family-name"
            fieldType="7"
          />

          {/* EMAIL ADDRESS */}

          <div className="sm:col-span-2">

            <TextField
              id={fieldId("Email")}
              name="Email"
              label="Email"
              placeholder="Enter Email Address"
              type="email"
              autoComplete="email"
              fieldType="9"
              required
              error={hasError("Email")}
              onChange={handleFieldChange}
            />
          </div>

          {/* ==================================
              BANGLADESH PHONE NUMBER
          ================================== */}

          <div
            className="
              w-full min-w-0
              sm:col-span-2
            "
          >
            <FieldLabel
              htmlFor={fieldId(
                "PhoneNumber_countrycode"
              )}
              required
            >
              Phone Number
            </FieldLabel>

            <div
              className="
                flex w-full
                min-w-0 gap-2
              "
            >
              {/* BANGLADESH COUNTRY CODE */}

              <span
                className={`
                  flex h-[46px] w-[68px]
                  shrink-0
                  items-center justify-center
                  rounded-[10px]
                  border
                  bg-[#F8F8FC]
                  text-[13px]
                  font-semibold
                  text-[#171717]

                  ${
                    hasError(
                      "PhoneNumber_countrycode"
                    )
                      ? "border-[#E84B37]"
                      : "border-[#D7D8E5]"
                  }
                `}
              >
                +880
              </span>

              {/* MOBILE INPUT */}

              <input
                id={fieldId(
                  "PhoneNumber_countrycode"
                )}
                name="PhoneNumber_countrycode"
                type="tel"
                compname="PhoneNumber"
                phoneformat="1"
                iscountrycodeenabled="false"
                fieldtype="11"
                inputMode="tel"
                autoComplete="tel-national"
                maxLength={20}
                placeholder="1XXXXXXXXX"
                required
                onChange={handlePhoneChange}
                aria-invalid={hasError(
                  "PhoneNumber_countrycode"
                )}
                className={`
                  ${inputBase}

                  ${
                    hasError(
                      "PhoneNumber_countrycode"
                    )
                      ? inputError
                      : inputNormal
                  }

                  flex-1
                `}
              />
            </div>
          </div>

          {/* ==================================
              ALL ZOHO DROPDOWN FIELDS
          ================================== */}

          {SELECTS.map((field) => (
            <SelectField
              key={field.name}
              {...field}
              id={fieldId(field.name)}
              error={hasError(field.name)}
              onChange={handleFieldChange}
            />
          ))}
        </div>

        {/* ==================================
            FIRST VALIDATION ERROR
        ================================== */}

        {activeError && (
          <div
            role="alert"
            className="
              rounded-[10px]
              border border-[#E84B37]
              bg-[#FFF5F3]
              px-4 py-3
            "
          >
            <div className="flex items-start gap-2">

              {/* ERROR ICON */}

              <svg
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="
                  mt-0.5 size-5
                  shrink-0
                  text-[#D93025]
                "
              >
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                />

                <path d="M12 7v6" />

                <path d="M12 17h.01" />
              </svg>

              {/* ERROR MESSAGE */}

              <p
                className="
                  text-[12px]
                  font-medium
                  leading-5
                  text-[#C62828]
                "
              >
                {activeError.message}
              </p>
            </div>
          </div>
        )}

        {/* ==================================
            SUBMIT BUTTON
        ================================== */}

        <div
          className="
            flex w-full
            items-center justify-center
          "
        >
          <button
            type="submit"
            disabled={status === "sending"}
            className="
              group relative
              flex min-h-[46px]
              w-full
              items-center justify-center
              gap-3 overflow-hidden
              rounded-[9px]
              bg-[#EB4630]
              px-5 py-3
              text-[14px]
              font-bold
              text-white
              transition-all duration-300
              motion-safe:hover:-translate-y-0.5
              hover:bg-[#D93A25]
              hover:shadow-lg
              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#EB4630]
              disabled:cursor-wait
              disabled:opacity-70
              disabled:hover:translate-y-0
            "
          >
            {status === "sending" ? (
              <>
                {/* LOADING SPINNER */}

                <span
                  aria-hidden="true"
                  className="
                    relative z-10
                    size-4
                    motion-safe:animate-spin
                    rounded-full
                    border-2
                    border-white/40
                    border-t-white
                  "
                />

                <span className="relative z-10">
                  Submitting...
                </span>
              </>
            ) : (
              <>
                {/* BUTTON LABEL */}

                <span className="relative z-10">
                  {submitLabel}
                </span>

                {/* ARROW ICON */}

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="
                    relative z-10
                    size-4 shrink-0
                    transition-transform
                    duration-300
                    motion-safe:group-hover:translate-x-1
                  "
                >
                  <path d="M5 12h14" />

                  <path d="m12 5 7 7-7 7" />
                </svg>

                {/* BUTTON SHINE EFFECT */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute inset-y-0
                    -left-[80%]
                    w-[50%]
                    -skew-x-[25deg]
                    bg-gradient-to-r
                    from-transparent
                    via-white/30
                    to-transparent
                    transition-[left]
                    duration-700
                    motion-safe:group-hover:left-[130%]
                  "
                />
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
