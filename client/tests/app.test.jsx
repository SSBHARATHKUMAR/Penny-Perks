import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../src/App";
import { AuthProvider } from "../src/context/AuthContext";
import api from "../src/services/api";
import { isEmail, validateFile, MAX_FILE_BYTES } from "../src/lib/validate";

vi.mock("../src/services/api", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
    defaults: { baseURL: "/api" },
    interceptors: { request: { use: vi.fn() }, response: { use: vi.fn() } },
  },
  setMemoryToken: vi.fn(),
}));

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  api.get.mockImplementation((url) => {
    if (url.startsWith("/auth/me")) return Promise.reject(new Error("401"));
    if (url.startsWith("/content/jobs")) return Promise.resolve({ data: { items: [] } });
    if (url.startsWith("/content/team")) return Promise.resolve({ data: { items: [] } });
    if (url.startsWith("/content/posts")) return Promise.resolve({ data: { posts: [] } });
    return Promise.resolve({ data: {} });
  });
});

describe("validation helpers", () => {
  it("validates emails", () => {
    expect(isEmail("a@b.in")).toBe(true);
    expect(isEmail("nope")).toBe(false);
  });
  it("validates resume files by type and size", () => {
    expect(validateFile(new File(["x"], "r.pdf", { type: "application/pdf" }))).toBeNull();
    expect(validateFile(new File(["x"], "r.exe", { type: "application/x-msdownload" }))).toMatch(/Unsupported/);
    const big = new File(["x"], "r.pdf", { type: "application/pdf" });
    Object.defineProperty(big, "size", { value: MAX_FILE_BYTES + 1 });
    expect(validateFile(big)).toMatch(/too large/);
  });
});

describe("public site", () => {
  it("renders the homepage hero and CTAs", async () => {
    renderAt("/");
    expect(await screen.findByRole("heading", { name: /Technology that keeps your business moving/i })).toBeTruthy();
    expect(screen.getAllByText(/Explore our products/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/restaurant outlets running Penny Perks POS/i)).toBeTruthy();
    // No custom cursor system anywhere in the rendered tree.
    expect(document.querySelector(".cursor-ring")).toBeNull();
    expect(document.querySelector("[data-cursor]")).toBeNull();
  });

  it("renders the careers application form with resume upload", async () => {
    renderAt("/careers");
    expect(await screen.findByRole("heading", { name: /Application form/i })).toBeTruthy();
    const fileInput = document.querySelector('input[type="file"]');
    expect(fileInput).toBeTruthy();
    const resumeLabel = screen.getAllByText(/Resume \(PDF\/DOC\/PNG\/JPG\/ZIP, max 5 MB\)/i)
      .find((el) => el.tagName === "LABEL");
    expect(resumeLabel?.getAttribute("for")).toBe(fileInput.id);
  });

  it("shows validation errors on the demo form and links labels to controls", async () => {
    renderAt("/contact");
    const submit = await screen.findByRole("button", { name: /Book a free demo/i });
    const nameInput = screen.getByPlaceholderText(/Full name/i);
    const nameLabel = screen.getByText(/Your name \*/i);
    expect(nameLabel.tagName).toBe("LABEL");
    expect(nameLabel.getAttribute("for")).toBe(nameInput.id);
    expect(nameInput.id).toBeTruthy();
    fireEvent.click(submit);
    await waitFor(() => expect(screen.getByText(/Name is required/i)).toBeTruthy());
    expect(nameInput.getAttribute("aria-invalid")).toBe("true");
    const describedBy = nameInput.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy)?.textContent).toMatch(/Name is required/i);
    expect(api.post).not.toHaveBeenCalled();
  });

  it("uses the required public email addresses and no legacy sales/hello aliases", async () => {
    renderAt("/contact");
    await screen.findByRole("button", { name: /Book a free demo/i });
    expect(screen.getAllByRole("link", { name: "help@pennyperks.in" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "hr@pennyperks.in" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "ceo@pennyperks.in" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "chair@pennyperks.in" }).length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toMatch(/sales@pennyperks\.in|hello@pennyperks\.in|support@pennyperks\.in|careers@pennyperks\.in/i);
    expect(document.querySelector('a[href="#main-content"]')).toBeTruthy();
  });

  it("keeps mailto links valid across public legal, trust and portal pages", async () => {
    const allowed = new Set([
      "mailto:help@pennyperks.in",
      "mailto:hr@pennyperks.in",
      "mailto:ceo@pennyperks.in",
      "mailto:chair@pennyperks.in",
    ]);
    for (const path of ["/refunds", "/trust", "/client/login"]) {
      const { unmount } = renderAt(path);
      await waitFor(() => expect(document.querySelectorAll('a[href^="mailto:"]').length).toBeGreaterThan(0));
      for (const link of document.querySelectorAll('a[href^="mailto:"]')) {
        expect(allowed.has(link.getAttribute("href"))).toBe(true);
        const name = link.getAttribute("aria-label") || link.textContent.trim();
        expect(name).not.toBe("");
        expect(name).not.toMatch(/undefined/i);
      }
      expect(document.body.textContent).not.toMatch(/undefined@|\bundefined\b/);
      unmount();
    }
  });
});

describe("protected routes", () => {
  it("redirects anonymous admin dashboard visitors to admin login", async () => {
    renderAt("/admin/dashboard");
    expect(await screen.findByText(/Admin login/i)).toBeTruthy();
  });
  it("redirects anonymous client dashboard visitors to client login", async () => {
    renderAt("/client/dashboard");
    expect(await screen.findByText(/Client login/i)).toBeTruthy();
  });
});
