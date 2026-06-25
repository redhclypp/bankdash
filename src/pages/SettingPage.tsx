import { useState } from "react";
import { Pencil } from "lucide-react";

type Tab = "profile" | "preferences" | "security";

export default function SettingPage() {
  const [tab, setTab] = useState<Tab>("profile");

  const tabs: { key: Tab; label: string }[] = [
    { key: "profile", label: "Edit Profile" },
    { key: "preferences", label: "Preference" },
    { key: "security", label: "Security" },
  ];

  return (
    <div className="rounded-[25px] bg-white border border-slate-100 p-5 md:p-8 shadow-sm">
      {/* Tabs */}
      <div className="flex gap-4 md:gap-8 border-b border-slate-100 mb-6 md:mb-8 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`relative pb-3 md:pb-4 text-sm md:text-base font-medium transition-colors whitespace-nowrap flex-shrink-0 ${tab === t.key ? "text-brand-600 font-semibold" : "text-slate-400 hover:text-slate-600"
              }`}
          >
            {t.label}
            {tab === t.key && (
              <span className="absolute left-0 -bottom-px h-[3px] w-full rounded-t-full bg-brand-600" />
            )}
          </button>
        ))}
      </div>

      {tab === "profile" && <EditProfile />}
      {tab === "preferences" && <Preferences />}
      {tab === "security" && <Security />}
    </div>
  );
}

function Field({ label, value, type = "text" }: { label: string; value: string; type?: string }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        type={type}
        defaultValue={value}
        className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-500 outline-none focus:border-brand-400"
      />
    </label>
  );
}

function SaveButton() {
  return (
    <button
      className="mt-6 md:mt-8 w-full md:w-[190px] rounded-[15px] bg-brand-600 py-3.5 text-base font-semibold text-white hover:bg-brand-700 transition-colors cursor-pointer text-center"
    >
      Save
    </button>
  );
}

function EditProfile() {
  return (
    <div>
      {/* Avatar: centered on mobile, left-aligned flex on desktop */}
      <div className="flex flex-col md:flex-row gap-6 md:gap-10">
        {/* Avatar */}
        <div className="flex justify-center md:block">
          <div className="relative h-24 w-24 shrink-0">
            <div className="h-24 w-24 rounded-full overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white text-2xl font-bold relative">
              <img
                src="/images/avatar.png"
                alt="Profile"
                className="absolute inset-0 h-full w-full object-cover rounded-full"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <button className="absolute bottom-0 right-0 grid h-[30px] w-[30px] place-items-center rounded-full bg-brand-600 text-white z-10 cursor-pointer shadow-md">
              <Pencil size={12} />
            </button>
          </div>
        </div>

        {/* Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 flex-1">
          <Field label="Your Name" value="Charlene Reed" />
          <Field label="User Name" value="Charlene Reed" />
          <Field label="Email" value="charlenereed@gmail.com" />
          <Field label="Password" value="••••••••••" type="password" />
          <Field label="Date of Birth" value="25 January 1990" />
          <Field label="Present Address" value="San Jose, California, USA" />
          <Field label="Permanent Address" value="San Jose, California, USA" />
          <Field label="City" value="San Jose" />
          <Field label="Postal Code" value="45962" />
          <Field label="Country" value="USA" />
        </div>
      </div>

      {/* Save button: full width on mobile, right-aligned on desktop */}
      <div className="md:flex md:justify-end">
        <SaveButton />
      </div>
    </div>
  );
}

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`h-6 w-11 rounded-full transition-colors relative shrink-0 ${on ? "bg-teal-400" : "bg-slate-200"}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-5" : "translate-x-0.5"
          }`}
      />
    </button>
  );
}

function Preferences() {
  const notifications = [
    { label: "I send or receive digital currency", checked: true },
    { label: "I receive merchant order", checked: false },
    { label: "There are recommendation for my account", checked: true },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 max-w-2xl">
        <Field label="Currency" value="USD" />
        <Field label="Time Zone" value="(GMT-12:00) International Date Line West" />
      </div>

      <div className="mt-6 md:mt-8">
        <h3 className="font-bold mb-4">Notification</h3>
        <div className="space-y-4">
          {notifications.map((n) => (
            <div key={n.label} className="flex items-center gap-4">
              <Toggle defaultChecked={n.checked} />
              <span className="text-sm text-ink">{n.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="md:flex md:justify-end">
        <SaveButton />
      </div>
    </div>
  );
}

function Security() {
  return (
    <div>
      <h3 className="font-bold mb-4">Two-factor Authentication</h3>
      <div className="flex items-center gap-4 mb-6 md:mb-8">
        <Toggle defaultChecked />
        <span className="text-sm text-ink">Enable or disable two factor authentication</span>
      </div>

      <h3 className="font-bold mb-4">Change Password</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 max-w-2xl">
        <Field label="Current Password" value="••••••••••" type="password" />
        <Field label="New Password" value="••••••••••" type="password" />
      </div>

      <div className="md:flex md:justify-end">
        <SaveButton />
      </div>
    </div>
  );
}
