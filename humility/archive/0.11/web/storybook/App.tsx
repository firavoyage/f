import * as React from "react";
import { Button } from "@base-ui/react/button";
import { Switch } from "@base-ui/react/switch";
import { Select } from "@base-ui/react/select";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

* { box-sizing: border-box; }
body {
  margin: 0;
  background: #f7f8fa;
  color: #20242d;
  font-family: 'DM Sans', sans-serif;
}
button, input { font: inherit; }
button { cursor: pointer; }
.settings {
  min-height: 100vh;
  display: flex;
}
.sidebar {
  width: 250px;
  padding: 30px 20px;
  background: white;
  border-right: 1px solid #e9ebef;
  flex-shrink: 0;
}
.brand {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 12px;
  font-family: Manrope, sans-serif;
  font-size: 19px;
  font-weight: 800;
  margin-bottom: 48px;
}
.brand-icon {
  background: #635bff;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  color: white;
  font-size: 19px;
}
.nav-label {
  font-size: 10px;
  font-weight: 700;
  color: #a1a6b0;
  letter-spacing: 1.4px;
  padding: 0 12px;
  margin-bottom: 12px;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 13px;
  border-radius: 9px;
  color: #737987;
  font-size: 13px;
  margin-bottom: 4px;
  border: 0;
  background: transparent;
  width: 100%;
  text-align: left;
}
.nav-item:hover { background: #f6f6fb; }
.nav-item.active {
  background: #f0efff;
  color: #635bff;
  font-weight: 700;
}
.nav-icon { width: 18px; text-align: center; font-size: 16px; }
.sidebar-bottom {
  position: absolute;
  bottom: 25px;
  width: 208px;
}
.workspace {
  display: flex;
  align-items: center;
  gap: 10px;
  border-top: 1px solid #eee;
  padding: 18px 8px 0;
}
.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e7e3ff;
  color: #635bff;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 13px;
}
.workspace-info { flex: 1; min-width: 0; }
.workspace-name { font-size: 12px; font-weight: 700; }
.workspace-email { font-size: 10px; color: #9297a3; margin-top: 3px; }
.main {
  flex: 1;
  min-width: 0;
  padding: 42px 6%;
}
.main-inner { max-width: 920px; margin: 0 auto; }
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 36px;
}
.breadcrumb { color: #a0a4ae; font-size: 12px; }
.breadcrumb strong { color: #343844; }
.status {
  background: #eaf8ef;
  color: #23985a;
  padding: 7px 11px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
}
h1 {
  font-family: Manrope, sans-serif;
  font-size: 29px;
  letter-spacing: -1px;
  margin: 0 0 8px;
}
.subtitle { color: #9095a1; font-size: 13px; margin-bottom: 31px; }
.tabs {
  display: flex;
  gap: 25px;
  border-bottom: 1px solid #e6e8ed;
  margin-bottom: 27px;
  overflow-x: auto;
}
.tab {
  border: 0;
  background: transparent;
  padding: 0 2px 13px;
  color: #9297a2;
  font-size: 13px;
  white-space: nowrap;
}
.tab.active {
  color: #635bff;
  border-bottom: 2px solid #635bff;
  font-weight: 700;
}
.section {
  background: white;
  border: 1px solid #eaecf0;
  border-radius: 13px;
  padding: 24px;
  margin-bottom: 17px;
}
.section-heading {
  font-family: Manrope, sans-serif;
  font-size: 15px;
  font-weight: 800;
  margin-bottom: 5px;
}
.section-desc { color: #969ba6; font-size: 11px; margin-bottom: 24px; }
.profile {
  display: flex;
  align-items: center;
  gap: 17px;
  padding-bottom: 23px;
  border-bottom: 1px solid #f0f1f4;
  margin-bottom: 22px;
}
.profile-avatar {
  width: 62px;
  height: 62px;
  border-radius: 17px;
  background: linear-gradient(135deg,#d6ceff,#a99aff);
  display: grid;
  place-items: center;
  color: white;
  font-size: 23px;
  font-weight: 700;
}
.profile-name { font-weight: 700; font-size: 14px; }
.profile-meta { color: #969ba6; font-size: 11px; margin-top: 5px; }
.small-btn {
  background: white;
  border: 1px solid #e5e6ec;
  padding: 8px 12px;
  border-radius: 7px;
  font-size: 11px;
  color: #555b67;
  margin-top: 9px;
}
.fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 19px;
}
.field label {
  display: block;
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #555b67;
}
.field input {
  width: 100%;
  height: 40px;
  border: 1px solid #e6e8ed;
  border-radius: 7px;
  padding: 0 12px;
  color: #303541;
  font-size: 12px;
  outline: none;
  background: white;
}
.field input:focus { border-color: #8178ff; }
.field.full { grid-column: 1 / -1; }
.setting-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 15px 0;
  border-top: 1px solid #f0f1f4;
}
.setting-title { font-size: 12px; font-weight: 700; }
.setting-desc { font-size: 11px; color: #999eaa; margin-top: 5px; line-height: 1.5; }
.switch-root {
  width: 39px;
  height: 22px;
  border-radius: 20px;
  background: #dfe1e7;
  padding: 3px;
  border: 0;
  flex-shrink: 0;
  transition: background .2s;
}
.switch-root[data-checked] { background: #635bff; }
.switch-thumb {
  display: block;
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: white;
  transition: transform .2s;
  box-shadow: 0 1px 3px #0002;
}
.switch-root[data-checked] .switch-thumb { transform: translateX(17px); }
.select-trigger {
  min-width: 140px;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  padding: 9px 11px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 7px;
  font-size: 11px;
  color: #454a55;
}
.select-popup {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 5px;
  box-shadow: 0 8px 25px #20204018;
  z-index: 20;
}
.select-item {
  padding: 9px 12px;
  border-radius: 5px;
  font-size: 12px;
  cursor: pointer;
}
.select-item[data-highlighted] { background: #f1efff; color: #635bff; }
.actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
}
.btn {
  padding: 10px 16px;
  border-radius: 7px;
  border: 1px solid #e5e6ec;
  background: white;
  color: #5e6470;
  font-size: 11px;
  font-weight: 700;
}
.btn-primary {
  color: white;
  background: #635bff;
  border-color: #635bff;
}
.btn-primary:hover { background: #5148eb; }
.danger { color: #e05252; }
.notice {
  color: #259b65;
  font-size: 11px;
  margin-right: auto;
}
@media(max-width: 760px) {
  .sidebar { width: 65px; padding: 22px 10px; }
  .brand { padding: 0 5px; margin-bottom: 40px; }
  .brand span:last-child, .nav-label, .nav-item span:not(.nav-icon),
  .workspace-info, .sidebar-bottom { display: none; }
  .nav-item { justify-content: center; padding: 13px 0; }
  .main { padding: 27px 18px; }
  .fields { grid-template-columns: 1fr; }
  .field.full { grid-column: auto; }
  .section { padding: 19px; }
}
@media(max-width: 430px) {
  .main { padding: 22px 12px; }
  h1 { font-size: 25px; }
  .topbar { margin-bottom: 25px; }
  .section { padding: 16px; }
}
`;

type TabName = "Profile" | "Notifications" | "Appearance" | "Security";

export default function App() {
  const [tab, setTab] = React.useState<TabName>("Profile");
  const [name, setName] = React.useState("Alex Morgan");
  const [email, setEmail] = React.useState("alex.morgan@example.com");
  const [role, setRole] = React.useState("Product Designer");
  const [company, setCompany] = React.useState("Acme Studio");
  const [saved, setSaved] = React.useState(false);

  const [notifications, setNotifications] = React.useState({
    product: true,
    weekly: false,
    security: true,
    marketing: false,
  });

  const [appearance, setAppearance] = React.useState("Light");
  const [language, setLanguage] = React.useState("English");
  const [twoFactor, setTwoFactor] = React.useState(true);

  const toggle = (key: keyof typeof notifications) => (checked: boolean) => {
    setNotifications((old) => ({ ...old, [key]: checked }));
  };

  const save = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const tabs: TabName[] = [
    "Profile",
    "Notifications",
    "Appearance",
    "Security",
  ];

  const icons: Record<TabName, string> = {
    Profile: "♙",
    Notifications: "♧",
    Appearance: "◐",
    Security: "♧",
  };

  const switchControl = (
    checked: boolean,
    onCheckedChange: (checked: boolean) => void
  ) => (
    <Switch.Root
      checked={checked}
      onCheckedChange={onCheckedChange}
      className="switch-root"
    >
      <Switch.Thumb className="switch-thumb" />
    </Switch.Root>
  );

  const settingRow = (
    title: string,
    description: string,
    checked: boolean,
    onChange: (checked: boolean) => void
  ) => (
    <div className="setting-row">
      <div>
        <div className="setting-title">{title}</div>
        <div className="setting-desc">{description}</div>
      </div>
      {switchControl(checked, onChange)}
    </div>
  );

  const selectControl = (
    value: string,
    options: string[],
    onChange: (value: string) => void
  ) => (
    <Select.Root value={value} onValueChange={(v) => v && onChange(v)}>
      <Select.Trigger className="select-trigger">
        <Select.Value />
        <Select.Icon>⌄</Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup className="select-popup">
            {options.map((option) => (
              <Select.Item
                key={option}
                value={option}
                className="select-item"
              >
                <Select.ItemText>{option}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );

  return (
    <>
      <style>{styles}</style>
      <div className="settings">
        <aside className="sidebar">
          <div className="brand">
            <span className="brand-icon">✳</span>
            <span>nimbus</span>
          </div>

          <div className="nav-label">WORKSPACE</div>
          {[
            ["⌂", "Overview"],
            ["▦", "Projects"],
            ["◷", "Activity"],
            ["♧", "Team"],
          ].map(([icon, label]) => (
            <button className="nav-item" key={label}>
              <span className="nav-icon">{icon}</span>
              <span>{label}</span>
            </button>
          ))}

          <div className="nav-label" style={{ marginTop: 35 }}>
            PREFERENCES
          </div>
          {tabs.map((item) => (
            <button
              key={item}
              onClick={() => setTab(item)}
              className={`nav-item ${tab === item ? "active" : ""}`}
            >
              <span className="nav-icon">{icons[item]}</span>
              <span>{item}</span>
            </button>
          ))}

          <div className="sidebar-bottom">
            <div className="workspace">
              <div className="avatar">AM</div>
              <div className="workspace-info">
                <div className="workspace-name">Alex Morgan</div>
                <div className="workspace-email">Free workspace</div>
              </div>
              <span style={{ color: "#999" }}>⌄</span>
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="main-inner">
            <div className="topbar">
              <div className="breadcrumb">
                Workspace / <strong>Settings</strong>
              </div>
              <div className="status">● All systems operational</div>
            </div>

            <h1>Settings</h1>
            <div className="subtitle">
              Manage your account, preferences, and workspace settings.
            </div>

            <div className="tabs">
              {tabs.map((item) => (
                <button
                  key={item}
                  className={`tab ${tab === item ? "active" : ""}`}
                  onClick={() => setTab(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {tab === "Profile" && (
              <>
                <section className="section">
                  <div className="section-heading">Personal information</div>
                  <div className="section-desc">
                    Update your personal details and profile information.
                  </div>

                  <div className="profile">
                    <div className="profile-avatar">AM</div>
                    <div style={{ flex: 1 }}>
                      <div className="profile-name">{name}</div>
                      <div className="profile-meta">
                        JPG or PNG. Maximum file size 2MB.
                      </div>
                      <button className="small-btn">
                        Upload new photo
                      </button>
                    </div>
                    <button className="small-btn danger">Remove</button>
                  </div>

                  <div className="fields">
                    <div className="field">
                      <label>Full name</label>
                      <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label>Email address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label>Job title</label>
                      <input
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label>Company</label>
                      <input
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </div>
                  </div>
                </section>

                <section className="section">
                  <div className="section-heading">Regional preferences</div>
                  <div className="section-desc">
                    Customize your language and regional settings.
                  </div>
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">Language</div>
                      <div className="setting-desc">
                        Choose your preferred language.
                      </div>
                    </div>
                    {selectControl(
                      language,
                      ["English", "日本語", "Français", "Deutsch", "Español"],
                      setLanguage
                    )}
                  </div>
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">Time zone</div>
                      <div className="setting-desc">
                        Your current time zone.
                      </div>
                    </div>
                    <span style={{ fontSize: 11, color: "#555b67" }}>
                      GMT +09:00 Tokyo
                    </span>
                  </div>
                </section>
              </>
            )}

            {tab === "Notifications" && (
              <section className="section">
                <div className="section-heading">
                  Notification preferences
                </div>
                <div className="section-desc">
                  Choose what updates you receive and how often.
                </div>
                {settingRow(
                  "Product updates",
                  "News about new features and improvements.",
                  notifications.product,
                  toggle("product")
                )}
                {settingRow(
                  "Weekly digest",
                  "A summary of your workspace activity every week.",
                  notifications.weekly,
                  toggle("weekly")
                )}
                {settingRow(
                  "Security alerts",
                  "Important notifications about account security.",
                  notifications.security,
                  toggle("security")
                )}
                {settingRow(
                  "Marketing emails",
                  "Offers, announcements, and occasional promotions.",
                  notifications.marketing,
                  toggle("marketing")
                )}
              </section>
            )}

            {tab === "Appearance" && (
              <>
                <section className="section">
                  <div className="section-heading">Appearance</div>
                  <div className="section-desc">
                    Personalize how Nimbus looks on your device.
                  </div>
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">Theme</div>
                      <div className="setting-desc">
                        Choose between light and dark appearance.
                      </div>
                    </div>
                    {selectControl(
                      appearance,
                      ["Light", "Dark", "System"],
                      setAppearance
                    )}
                  </div>
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">Compact layout</div>
                      <div className="setting-desc">
                        Display more content with less spacing.
                      </div>
                    </div>
                    {switchControl(false, () => {})}
                  </div>
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">Animations</div>
                      <div className="setting-desc">
                        Enable interface transitions and animations.
                      </div>
                    </div>
                    {switchControl(true, () => {})}
                  </div>
                </section>
              </>
            )}

            {tab === "Security" && (
              <>
                <section className="section">
                  <div className="section-heading">
                    Account security
                  </div>
                  <div className="section-desc">
                    Protect your account and manage sign-in preferences.
                  </div>
                  {settingRow(
                    "Two-factor authentication",
                    "Add an extra layer of security to your account.",
                    twoFactor,
                    setTwoFactor
                  )}
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">Password</div>
                      <div className="setting-desc">
                        Last changed 30 days ago.
                      </div>
                    </div>
                    <button className="small-btn" style={{ margin: 0 }}>
                      Change password
                    </button>
                  </div>
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">Active sessions</div>
                      <div className="setting-desc">
                        Manage devices currently signed into your account.
                      </div>
                    </div>
                    <button className="small-btn" style={{ margin: 0 }}>
                      View sessions
                    </button>
                  </div>
                </section>
                <section className="section">
                  <div className="section-heading danger">
                    Danger zone
                  </div>
                  <div className="setting-row">
                    <div>
                      <div className="setting-title">
                        Delete account
                      </div>
                      <div className="setting-desc">
                        Permanently delete your account and associated data.
                      </div>
                    </div>
                    <button className="small-btn danger">
                      Delete account
                    </button>
                  </div>
                </section>
              </>
            )}

            <div className="actions">
              {saved && <span className="notice">✓ Changes saved successfully</span>}
              <Button className="btn" onClick={() => window.location.reload()}>
                Cancel
              </Button>
              <Button className="btn btn-primary" onClick={save}>
                Save changes →
              </Button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}