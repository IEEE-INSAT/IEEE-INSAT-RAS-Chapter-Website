import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { InquiryForm } from "@/components/site/InquiryForm";
import { contact } from "@/content/site";

describe("InquiryForm", () => {
  let assigned = "";
  const original = window.location;

  beforeEach(() => {
    assigned = "";
    Object.defineProperty(window, "location", {
      configurable: true,
      value: { ...original, set href(v: string) { assigned = v; }, get href() { return assigned; } },
    });
  });
  afterEach(() => {
    Object.defineProperty(window, "location", { configurable: true, value: original });
  });

  const fill = (name: string, value: string) =>
    fireEvent.change(document.querySelector(`[name="${name}"]`)!, { target: { value } });

  it("blocks submission and explains what is missing", () => {
    render(<InquiryForm subjectPrefix="General inquiry" />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(screen.getByText("Tell us your name.")).toBeInTheDocument();
    expect(screen.getByText("We need an email to reply.")).toBeInTheDocument();
    expect(assigned).toBe("");
  });

  it("rejects a malformed email", () => {
    render(<InquiryForm subjectPrefix="General inquiry" />);
    fill("name", "Test Visitor");
    fill("email", "not-an-email");
    fill("message", "Hello, a question about NRW.");
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(screen.getByText("This email doesn't look right.")).toBeInTheDocument();
    expect(assigned).toBe("");
  });

  it("opens an email to the official chapter address with subject and extra fields", () => {
    render(<InquiryForm subjectPrefix="Partnership inquiry" fields={[{ name: "org", label: "Organisation" }]} />);
    fill("name", "Test Visitor");
    fill("email", "visitor@example.com");
    fill("org", "Example Org");
    fill("message", "We would like to sponsor a challenge.");
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(assigned.startsWith(`mailto:${contact.email}?`)).toBe(true);
    const q = new URLSearchParams(assigned.split("?")[1]);
    expect(q.get("subject")).toBe("Partnership inquiry — Test Visitor");
    expect(q.get("body")).toContain("We would like to sponsor a challenge.");
    expect(q.get("body")).toContain("Organisation: Example Org");
    expect(q.get("body")).toContain("visitor@example.com");
    expect(screen.getByRole("status")).toHaveTextContent(/email app should now open/i);
  });
});
