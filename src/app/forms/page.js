"use client";

import { useState } from "react";
import Header from "../components/Header";
import HeaderNav from "../components/HeaderNav";
import Header from "../components/Header";

const initialForm = {
  name: "",
  email: "",
  role: "student",
  message: "",
};

export default function FormsPage() {
  const [clicks, setClicks] = useState(0);
  const [lastEvent, setLastEvent] = useState("None yet");
  const [liveInput, setLiveInput] = useState("");
  const [formData, setFormData] = useState(initialForm);
  const [formErrors, setFormErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("");
  const [uncontrolledResult, setUncontrolledResult] = useState("");

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClicks = () => {
    setClicks((prev) => prev + 1);
    setLastEvent("Button Clicked!");
  };
  const validateForm = (data) => {
    const nextErrors = {};
    if (!data.name.trim()) nextErrors.name = "Name is required.";
    if (!data.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!data.email.includes("@")) {
      nextErrors.email = "Email must include an @ symbol.";
    }
    if (!data.message.trim()) nextErrors.message = "Message is required.";
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(formData);
    setFormErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitStatus("Form submitted! We'll follow up in class.");
      setFormData(initialForm);
    } else {
      setSubmitStatus("Fix the highlighted fields, then resubmit.");
    }

    // use async to POST data
  };

  const handleUncontrolledSubmit = (event) => {
    event.preventDefault();
    const formValues = Object.fromEntries(new FormData(event.currentTarget));
    setUncontrolledResult(
      `Received: ${formValues.nickname || "Anonymous"} (${formValues.level})`,
    );
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <HeaderNav name={"FORMS"} link={"/"}></HeaderNav>
      <div className="bg-[radial-gradient(circle_at_top,#3b1d5c,#0f172a_45%,#020617_100%)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <p className="text-sm uppercase tracking-[0.3em] text-amber-300">
            TL Simulation Session
          </p>
          <h1 className="mt-4 font-serif text-4xl text-slate-50 sm:text-5xl">
            Day 3: Next.js Events &amp; Forms
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
            Objective: Teach students how to handle user interactions in
            Next.js, focusing on event handling and form management.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 pt-10 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h2 className="text-2xl font-semibold text-amber-200">
            Team Lead Brief
          </h2>
          <p className="mt-3 text-slate-200">
            Keep the session hands-on. Every concept should pair with a quick
            demo so students see the event flow in action.
          </p>
          <div className="mt-6 space-y-4 text-sm text-slate-200">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Key Learning Objectives
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Handle clicks, input changes, and form submissions.</li>
                <li>
                  Compare React/Next.js event handling to vanilla JavaScript.
                </li>
                <li>Build and validate forms with clear user feedback.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Session Flow
              </p>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                <li>Warm-up event handling demo (click + input).</li>
                <li>Controlled form walkthrough + validation.</li>
                <li>Uncontrolled vs controlled comparison.</li>
                <li>Recap best practices and Q&amp;A.</li>
              </ol>
            </div>
          </div>
        </section>

        <aside className="rounded-3xl border border-amber-400/40 bg-linear-to-b from-amber-400/10 via-slate-900/80 to-slate-950 p-8">
          <h3 className="text-lg font-semibold text-amber-200">
            Instructor Notes
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>React wraps native events with SyntheticEvents.</li>
            <li>Use camelCase handlers: onClick, onChange, onSubmit.</li>
            <li>Prefer controlled inputs for predictable state.</li>
            <li>Validate early, communicate clearly, show next steps.</li>
          </ul>
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-slate-300">
            Tip: Use <span className="text-amber-200">preventDefault()</span> on
            form submissions to keep React in control.
          </div>
        </aside>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 lg:grid-cols-2">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-slate-50">
            Event Handling Playground
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Highlight how React handlers receive an event object and update
            state instead of touching the DOM directly.
          </p>

          <div className="mt-6 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleClicks}
                  className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:hover:-translate-y-px hover:bg-amber-300"
                >
                  Click me
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setLastEvent("Mouse entered button")}
                  className="rounded-full border border-amber-400/60 px-4 py-2 text-sm text-amber-200 hover:bg-amber-400/10"
                >
                  Hover check
                </button>
                <span className="text-sm text-slate-200">
                  Clicks: <strong>{clicks}</strong>
                </span>
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-400">
                Last event: {lastEvent}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
                onChange demo
              </label>
              <input
                type="text"
                value={liveInput}
                onChange={(event) => {
                  setLiveInput(event.target.value);
                  setLastEvent("Input change");
                }}
                placeholder="Type here to see controlled input"
                className="mt-3 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              />
              <p className="mt-3 text-sm text-slate-200">
                Live value: <span className="text-amber-200">{liveInput}</span>
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-slate-50">
            Controlled Form Lab
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Controlled components store input values in React state, which makes
            validation and feedback easy.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleFieldChange}
                placeholder="Ada Lovelace"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              />
              {formErrors.name && (
                <p className="mt-2 text-xs text-rose-300">{formErrors.name}</p>
              )}
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleFieldChange}
                placeholder="ada@nextjs.dev"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              />
              {formErrors.email && (
                <p className="mt-2 text-xs text-rose-300">{formErrors.email}</p>
              )}
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleFieldChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              >
                <option value="student">Student</option>
                <option value="mentor">Mentor</option>
                <option value="guest">Guest</option>
              </select>
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleFieldChange}
                placeholder="Share what you want to practice next..."
                rows={4}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              />
              {formErrors.message && (
                <p className="mt-2 text-xs text-rose-300">
                  {formErrors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="rounded-full bg-amber-400 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-px hover:bg-amber-300"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormData(initialForm);
                  setFormErrors({});
                  setSubmitStatus("");
                }}
                className="rounded-full border border-white/20 px-5 py-2 text-sm text-slate-200 hover:bg-white/5"
              >
                Reset
              </button>
              {submitStatus && (
                <p className="text-sm text-amber-200">{submitStatus}</p>
              )}
            </div>
          </form>
        </section>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-slate-50">
            Controlled vs Uncontrolled
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            Controlled inputs keep React state as the single source of truth.
            Uncontrolled inputs let the DOM store values until submit.
          </p>

          <form
            onSubmit={handleUncontrolledSubmit}
            className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4"
          >
            <label className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Uncontrolled demo
            </label>
            <input
              name="nickname"
              defaultValue="Guest"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            />
            <select
              name="level"
              defaultValue="beginner"
              className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950 px-4 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <button
              type="submit"
              className="mt-2 rounded-full border border-amber-400/60 px-4 py-2 text-sm text-amber-200 hover:bg-amber-400/10"
            >
              Submit uncontrolled
            </button>
            {uncontrolledResult && (
              <p className="text-xs text-slate-300">{uncontrolledResult}</p>
            )}
          </form>
        </section>

        {/* <section className="rounded-3xl border border-white/10 bg-linear-to-br from-slate-900 via-slate-950 to-black p-8">
          <h2 className="text-2xl font-semibold text-slate-50">
            Validation &amp; Feedback Best Practices
          </h2>
          <div className="mt-5 grid gap-4 text-sm text-slate-200 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Validation
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Validate required fields on submit.</li>
                <li>Show inline errors near the input.</li>
                <li>Keep messages short and specific.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                User Feedback
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Confirm success with a clear status.</li>
                <li>Disable buttons if needed to prevent spam.</li>
                <li>Show progress if a request takes time.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                React vs Vanilla JS
              </p>
              <p className="mt-3 text-sm text-slate-200">
                In vanilla JS you often query the DOM and attach listeners
                manually. In React/Next.js, you declare handlers in JSX and let
                state drive the UI updates for you.
              </p>
            </div>
          </div>
        </section> */}
      </div>
    </div>
  );
}
