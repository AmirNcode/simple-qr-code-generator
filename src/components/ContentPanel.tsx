import type { Contents, ContentType } from "../types";
import type { Option } from "./ui";
import { Checkbox, Field, Input, Select, Textarea } from "./ui";

const TABS: Option<ContentType>[] = [
  { value: "url", label: "URL" },
  { value: "text", label: "Text" },
  { value: "wifi", label: "WiFi" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "sms", label: "SMS" },
  { value: "vcard", label: "Contact" },
  { value: "geo", label: "Location" },
  { value: "event", label: "Event" },
];

type UpdateContent = <T extends ContentType>(
  type: T,
  patch: Partial<Contents[T]>,
) => void;

export function ContentPanel({
  activeType,
  contents,
  setActiveType,
  updateContent,
}: {
  activeType: ContentType;
  contents: Contents;
  setActiveType: (type: ContentType) => void;
  updateContent: UpdateContent;
}) {
  return (
    <section className="content-panel">
      <div className="tabs" role="tablist" aria-label="QR content type">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={activeType === tab.value}
            className={`tab${activeType === tab.value ? " is-active" : ""}`}
            onClick={() => setActiveType(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="content-fields">
        <Fields
          activeType={activeType}
          contents={contents}
          updateContent={updateContent}
        />
      </div>
    </section>
  );
}

function Fields({
  activeType,
  contents,
  updateContent,
}: {
  activeType: ContentType;
  contents: Contents;
  updateContent: UpdateContent;
}) {
  switch (activeType) {
    case "url":
      return (
        <Field label="Website URL" hint="https:// added if you omit it">
          <Input
            type="url"
            value={contents.url.url}
            placeholder="example.com"
            ariaLabel="URL"
            onChange={(url) => updateContent("url", { url })}
          />
        </Field>
      );

    case "text":
      return (
        <Field label="Plain text">
          <Textarea
            value={contents.text.text}
            rows={4}
            placeholder="Any text to encode…"
            ariaLabel="Text"
            onChange={(text) => updateContent("text", { text })}
          />
        </Field>
      );

    case "wifi":
      return (
        <>
          <Field label="Network name (SSID)">
            <Input
              value={contents.wifi.ssid}
              placeholder="MyNetwork"
              ariaLabel="WiFi SSID"
              onChange={(ssid) => updateContent("wifi", { ssid })}
            />
          </Field>
          <Field label="Encryption">
            <Select
              value={contents.wifi.encryption}
              options={[
                { value: "WPA", label: "WPA/WPA2" },
                { value: "WEP", label: "WEP" },
                { value: "nopass", label: "None" },
              ]}
              ariaLabel="WiFi encryption"
              onChange={(encryption) => updateContent("wifi", { encryption })}
            />
          </Field>
          {contents.wifi.encryption !== "nopass" ? (
            <Field label="Password">
              <Input
                type="text"
                value={contents.wifi.password}
                placeholder="Password"
                ariaLabel="WiFi password"
                onChange={(password) => updateContent("wifi", { password })}
              />
            </Field>
          ) : null}
          <Checkbox
            checked={contents.wifi.hidden}
            label="Hidden network"
            onChange={(hidden) => updateContent("wifi", { hidden })}
          />
        </>
      );

    case "email":
      return (
        <>
          <Field label="To">
            <Input
              type="email"
              value={contents.email.to}
              placeholder="name@example.com"
              ariaLabel="Email address"
              onChange={(to) => updateContent("email", { to })}
            />
          </Field>
          <Field label="Subject">
            <Input
              value={contents.email.subject}
              ariaLabel="Email subject"
              onChange={(subject) => updateContent("email", { subject })}
            />
          </Field>
          <Field label="Body">
            <Textarea
              value={contents.email.body}
              ariaLabel="Email body"
              onChange={(body) => updateContent("email", { body })}
            />
          </Field>
        </>
      );

    case "phone":
      return (
        <Field label="Phone number">
          <Input
            type="tel"
            value={contents.phone.number}
            placeholder="+1 555 123 4567"
            ariaLabel="Phone number"
            onChange={(number) => updateContent("phone", { number })}
          />
        </Field>
      );

    case "sms":
      return (
        <>
          <Field label="Phone number">
            <Input
              type="tel"
              value={contents.sms.number}
              placeholder="+1 555 123 4567"
              ariaLabel="SMS number"
              onChange={(number) => updateContent("sms", { number })}
            />
          </Field>
          <Field label="Message">
            <Textarea
              value={contents.sms.message}
              ariaLabel="SMS message"
              onChange={(message) => updateContent("sms", { message })}
            />
          </Field>
        </>
      );

    case "vcard":
      return (
        <>
          <div className="field-row">
            <Field label="First name">
              <Input
                value={contents.vcard.firstName}
                ariaLabel="First name"
                onChange={(firstName) => updateContent("vcard", { firstName })}
              />
            </Field>
            <Field label="Last name">
              <Input
                value={contents.vcard.lastName}
                ariaLabel="Last name"
                onChange={(lastName) => updateContent("vcard", { lastName })}
              />
            </Field>
          </div>
          <div className="field-row">
            <Field label="Organization">
              <Input
                value={contents.vcard.org}
                ariaLabel="Organization"
                onChange={(org) => updateContent("vcard", { org })}
              />
            </Field>
            <Field label="Title">
              <Input
                value={contents.vcard.title}
                ariaLabel="Title"
                onChange={(title) => updateContent("vcard", { title })}
              />
            </Field>
          </div>
          <Field label="Phone">
            <Input
              type="tel"
              value={contents.vcard.phone}
              ariaLabel="Contact phone"
              onChange={(phone) => updateContent("vcard", { phone })}
            />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              value={contents.vcard.email}
              ariaLabel="Contact email"
              onChange={(email) => updateContent("vcard", { email })}
            />
          </Field>
          <Field label="Website">
            <Input
              type="url"
              value={contents.vcard.url}
              ariaLabel="Contact website"
              onChange={(url) => updateContent("vcard", { url })}
            />
          </Field>
          <Field label="Address">
            <Textarea
              value={contents.vcard.address}
              rows={2}
              ariaLabel="Contact address"
              onChange={(address) => updateContent("vcard", { address })}
            />
          </Field>
        </>
      );

    case "geo":
      return (
        <div className="field-row">
          <Field label="Latitude">
            <Input
              value={contents.geo.lat}
              placeholder="51.5074"
              ariaLabel="Latitude"
              onChange={(lat) => updateContent("geo", { lat })}
            />
          </Field>
          <Field label="Longitude">
            <Input
              value={contents.geo.lng}
              placeholder="-0.1278"
              ariaLabel="Longitude"
              onChange={(lng) => updateContent("geo", { lng })}
            />
          </Field>
        </div>
      );

    case "event":
      return (
        <>
          <Field label="Title">
            <Input
              value={contents.event.title}
              ariaLabel="Event title"
              onChange={(title) => updateContent("event", { title })}
            />
          </Field>
          <Field label="Location">
            <Input
              value={contents.event.location}
              ariaLabel="Event location"
              onChange={(location) => updateContent("event", { location })}
            />
          </Field>
          <div className="field-row">
            <Field label="Starts">
              <Input
                type="datetime-local"
                value={contents.event.start}
                ariaLabel="Event start"
                onChange={(start) => updateContent("event", { start })}
              />
            </Field>
            <Field label="Ends">
              <Input
                type="datetime-local"
                value={contents.event.end}
                ariaLabel="Event end"
                onChange={(end) => updateContent("event", { end })}
              />
            </Field>
          </div>
          <Field label="Description">
            <Textarea
              value={contents.event.description}
              ariaLabel="Event description"
              onChange={(description) => updateContent("event", { description })}
            />
          </Field>
        </>
      );

    default:
      return null;
  }
}
