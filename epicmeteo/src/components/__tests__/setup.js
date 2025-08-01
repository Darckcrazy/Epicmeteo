import "@testing-library/jest-dom";
import { vi } from "vitest";

// Mock per react-router-dom
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
    useParams: () => ({ city: "test-city" }),
  };
});

// Mock per axios
vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
  },
}));
