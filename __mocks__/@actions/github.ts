import { vi } from "vitest";

export const context = {
  payload: {
    pull_request: {
      number: 123,
      head: {
        ref: "feature/123-sample-feature",
      },
    },
  },
  repo: {
    owner: "monalisa",
    repo: "helloworld",
  },
};

const mockApi = {
  rest: {
    issues: {
      addLabels: vi.fn(),
      removeLabel: vi.fn(),
    },
    pulls: {
      get: vi.fn().mockResolvedValue({
        data: {
          number: 123,
          title: "pr title",
        },
      }),
      listFiles: {
        endpoint: {
          merge: vi.fn().mockReturnValue({}),
        },
      },
    },
    repos: {
      getContent: vi.fn(),
    },
  },
  paginate: vi.fn(),
};

export const getOctokit = vi.fn().mockImplementation(() => mockApi);
