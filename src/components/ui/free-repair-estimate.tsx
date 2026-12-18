"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { businessInfo } from "@/data/business-info";

const brands = [
  "Apple",
  "Samsung",
  "OPPO",
  "vivo",
  "Xiaomi",
  "HONOR",
  "Huawei",
  "realme",
  "Other",
];

const problems = [
  "Screen / LCD",
  "Battery",
  "Backglass",
  "Charging Port",
  "Motherboard",
  "Water Damage",
  "Camera",
  "Speaker / Microphone",
  "Software",
  "Not Sure / Other",
];

const services = [
  "Walk-in",
  "Appointment",
  "On-site Repair",
  "Pickup & Delivery",
];

const fieldClass =
  "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base text-black outline-none focus:border-[#0876B5] focus:ring-2 focus:ring-[#39B5FF]/30";

const labelClass =
  "mb-2 block text-sm font-semibold text-neutral-800";

export default function FreeRepairEstimate() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [problem, setProblem] = useState("");
  const [service, setService] = useState("Walk-in");
  const [location, setLocation] = useState("");
  const [postcode, setPostcode] = useState("");
  const [details, setDetails] = useState("");
  const [agreed, setAgreed] = useState(false);

  const requiresLocation =
    service === "On-site Repair" ||
    service === "Pickup & Delivery";

  function openDialog() {
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!brand || !model.trim() || !problem || !service) {
      return;
    }

    if (
      requiresLocation &&
      (!location.trim() || !/^\d{5}$/.test(postcode) || !agreed)
    ) {
      return;
    }

    const lines = [
      "Hi Forte Fix! I would like to request a free repair estimate.",
      "",
      `Phone Brand: ${brand}`,
      `Phone Model: ${model.trim()}`,
      `Phone Problem: ${problem}`,
      `Preferred Service: ${service}`,
    ];

    if (requiresLocation) {
      lines.push(
        `Service Location: ${location.trim()}`,
        `Postcode: ${postcode}`,
        "Service Terms: Acknowledged"
      );
    }

    lines.push(
      `Additional Details: ${details.trim() || "-"}`
    );

    const url =
      `https://wa.me/${businessInfo.whatsappNumber}` +
      `?text=${encodeURIComponent(lines.join("\n"))}`;

    window.location.assign(url);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        className="inline-flex min-h-[54px] cursor-pointer items-center justify-center rounded-full bg-[#39B5FF] px-6 py-4 text-sm font-bold text-black transition-colors hover:bg-[#8DD6FF]"
      >
        Get Your Free Estimate
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="estimate-title"
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDialog();
          }
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-[520px] overflow-y-auto overscroll-contain rounded-2xl border-0 bg-white p-0 text-black shadow-2xl backdrop:bg-black/60"
      >
        <div className="relative px-5 py-6 sm:px-8 sm:py-8">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close repair estimate"
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-2xl hover:bg-neutral-200"
          >
            &times;
          </button>

          <div className="mb-6 pr-10">
            <div className="mb-3 h-1 w-12 rounded-full bg-[#39B5FF]" />

            <h2
              id="estimate-title"
              className="text-2xl font-black text-black sm:text-3xl"
            >
              Get Your Free Estimate
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Tell us about your device and we&apos;ll help
              you find the right repair solution.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="estimate-brand" className={labelClass}>
                Phone Brand *
              </label>

              <select
                id="estimate-brand"
                required
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
                className={fieldClass}
              >
                <option value="">Select phone brand</option>

                {brands.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="estimate-model" className={labelClass}>
                Phone Model *
              </label>

              <input
                id="estimate-model"
                required
                pattern=".*\S.*"
                maxLength={100}
                value={model}
                onChange={(event) => setModel(event.target.value)}
                placeholder="e.g. iPhone 15 Pro Max"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="estimate-problem" className={labelClass}>
                Phone Problem *
              </label>

              <select
                id="estimate-problem"
                required
                value={problem}
                onChange={(event) => setProblem(event.target.value)}
                className={fieldClass}
              >
                <option value="">Select phone problem</option>

                {problems.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <fieldset>
              <legend className={labelClass}>
                Preferred Service *
              </legend>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {services.map((item) => (
                  <label
                    key={item}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-sm ${
                      service === item
                        ? "border-[#0876B5] bg-[#EDF5FF]"
                        : "border-neutral-200 bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="estimate-service"
                      value={item}
                      checked={service === item}
                      onChange={() => {
                        setService(item);
                        setAgreed(false);
                      }}
                      className="accent-[#0876B5]"
                    />

                    {item}
                  </label>
                ))}
              </div>
            </fieldset>

            {requiresLocation && (
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="estimate-location"
                    className={labelClass}
                  >
                    Service Location *
                  </label>

                  <input
                    id="estimate-location"
                    required
                    pattern=".*\S.*"
                    maxLength={150}
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    placeholder="e.g. Taman Connaught"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="estimate-postcode"
                    className={labelClass}
                  >
                    Postcode *
                  </label>

                  <input
                    id="estimate-postcode"
                    required
                    inputMode="numeric"
                    pattern="[0-9]{5}"
                    maxLength={5}
                    value={postcode}
                    onChange={(event) =>
                      setPostcode(
                        event.target.value.replace(/\D/g, "").slice(0, 5)
                      )
                    }
                    placeholder="e.g. 56000"
                    className={fieldClass}
                  />
                </div>

                <div className="rounded-xl border border-[#B8DFFF] bg-[#EDF5FF] p-4">
                  <h3 className="mb-2 text-sm font-bold">
                    Service Terms &amp; Conditions
                  </h3>

                  <ul className="list-disc space-y-2 pl-4 text-xs leading-relaxed text-neutral-700">
                    <li>
                      Subject to service area, availability
                      and repair suitability.
                    </li>

                    <li>
                      Additional service charges may apply
                      depending on location and travel distance.
                    </li>

                    <li>
                      Applicable charges will be communicated
                      and confirmed in advance.
                    </li>

                    {service === "On-site Repair" ? (
                      <>
                        <li>
                          Certain repairs may require workshop
                          facilities.
                        </li>
                        <li>
                          Appointment arrangements are subject
                          to confirmation.
                        </li>
                      </>
                    ) : (
                      <>
                        <li>
                          Repair quotations are subject to
                          device inspection.
                        </li>
                        <li>
                          Repairs proceed upon customer approval.
                        </li>
                        <li>
                          Return delivery arrangements will
                          be confirmed separately.
                        </li>
                      </>
                    )}
                  </ul>

                  <label className="mt-4 flex cursor-pointer items-start gap-2 border-t border-[#B8DFFF] pt-4 text-xs font-medium leading-relaxed">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(event) => setAgreed(event.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-[#0876B5]"
                    />

                    I have read and agree to the service terms.
                  </label>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="estimate-details"
                className={labelClass}
              >
                Additional Details (Optional)
              </label>

              <textarea
                id="estimate-details"
                rows={3}
                maxLength={1000}
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                placeholder="Tell us more about your phone problem..."
                className={`${fieldClass} resize-y`}
              />
            </div>

            <button
              type="submit"
              disabled={requiresLocation && !agreed}
              className="flex min-h-[54px] w-full cursor-pointer items-center justify-center rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-[#20BD5A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Get Estimate via WhatsApp
            </button>

            <p className="text-center text-xs leading-relaxed text-neutral-500">
              Free enquiry. No obligation.
              <br />
              Your final quotation will be confirmed by our team.
            </p>
          </form>
        </div>
      </dialog>
    </>
  );
}