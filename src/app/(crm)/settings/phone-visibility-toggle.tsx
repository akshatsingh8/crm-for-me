"use client";

import { useOptimistic, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { maskPhone } from "../phone-display";
import { togglePhoneVisibilityAction } from "./actions";

const SAMPLE_PHONE = "+91 98765 43210";

export function PhoneVisibilityToggle({ initialShowPhones }: { initialShowPhones: boolean }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [optimisticShowPhones, setOptimisticShowPhones] = useOptimistic(initialShowPhones);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  function handleToggle() {
    if (isPending) return;
    const next = !optimisticShowPhones;
    setError("");
    setSaved(false);
    startTransition(async () => {
      setOptimisticShowPhones(next);
      try {
        await togglePhoneVisibilityAction(next);
        setSaved(true);
        router.refresh();
      } catch {
        setError("Could not update setting. Please try again.");
      }
    });
  }

  return (
    <section className="settings-card" aria-labelledby="phone-visibility-heading">
      <div className="settings-row">
        <div className="settings-copy">
          <div className="settings-title-line">
            <h2 id="phone-visibility-heading">Show phone numbers for all leads</h2>
            <span className={`settings-badge${optimisticShowPhones ? " is-on" : ""}`}>
              {optimisticShowPhones ? "Shown" : "Hidden"}
            </span>
          </div>
          <p className="muted">
            Toggle whether full phone numbers or masked numbers are displayed across Leads, Lead calling, and Lead profiles.
          </p>
          <div className="settings-preview" aria-live="polite">
            <span>Preview</span>
            <strong>{optimisticShowPhones ? SAMPLE_PHONE : maskPhone(SAMPLE_PHONE)}</strong>
          </div>
        </div>
        <div className="settings-control">
          <button
            type="button"
            role="switch"
            aria-checked={optimisticShowPhones}
            aria-label="Show phone numbers for all leads"
            className={`settings-switch${optimisticShowPhones ? " is-checked" : ""}`}
            disabled={isPending}
            onClick={handleToggle}
          >
            <span className="settings-switch-thumb" aria-hidden="true" />
          </button>
          <span className="settings-control-hint">
            {isPending ? "Saving…" : saved ? "Saved" : optimisticShowPhones ? "Click to hide" : "Click to show"}
          </span>
        </div>
      </div>
      {error ? <p className="form-error settings-error" role="alert">{error}</p> : null}
    </section>
  );
}
