import { getPhoneVisibility } from "@/lib/settings";
import { PhoneVisibilityToggle } from "./phone-visibility-toggle";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const showPhones = await getPhoneVisibility();

  return (
    <div className="page-wrap narrow-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Workspace preferences</p>
          <h1>Settings</h1>
          <p className="muted">Control display and privacy preferences across your CRM workspace.</p>
        </div>
      </header>

      <div className="settings-stack">
        <PhoneVisibilityToggle initialShowPhones={showPhones} />
      </div>
    </div>
  );
}
