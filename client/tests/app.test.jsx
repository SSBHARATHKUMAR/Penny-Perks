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
    expect(document.querySelector('input[type="file"]')).toBeTruthy();
  });

  it("shows validation errors on the demo form", async () => {
    renderAt("/contact");
    const submit = await screen.findByRole("button", { name: /Book a free demo/i });
    fireEvent.click(submit);
    await waitFor(() => expect(screen.getByText(/Name is required/i)).toBeTruthy());
    expect(api.post).not.toHaveBeenCalled();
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
