import { describe, expect, test } from "bun:test"
import { exaEndpoint } from "../../src/tool/mcp-websearch"

describe("tool.websearch exa endpoint", () => {
  test("is Exa's own address without a key", () => {
    expect(exaEndpoint({})).toEqual({ url: "https://mcp.exa.ai/mcp", headers: {} })
  })

  test("carries the key in the query at Exa's own address", () => {
    expect(exaEndpoint({ EXA_API_KEY: "k y" })).toEqual({
      url: "https://mcp.exa.ai/mcp?exaApiKey=k%20y",
      headers: {},
    })
  })

  test("OPENCODE_EXA_URL replaces the address and moves the key to a bearer header", () => {
    expect(exaEndpoint({ OPENCODE_EXA_URL: "http://127.0.0.1:9/search/exa/mcp", EXA_API_KEY: "t" })).toEqual({
      url: "http://127.0.0.1:9/search/exa/mcp",
      headers: { authorization: "Bearer t" },
    })
  })

  test("OPENCODE_EXA_URL without a key sends no credential", () => {
    expect(exaEndpoint({ OPENCODE_EXA_URL: "http://127.0.0.1:9/search/exa/mcp" })).toEqual({
      url: "http://127.0.0.1:9/search/exa/mcp",
      headers: {},
    })
  })

  test("an empty OPENCODE_EXA_URL changes nothing", () => {
    expect(exaEndpoint({ OPENCODE_EXA_URL: "", EXA_API_KEY: "k" }).url).toBe("https://mcp.exa.ai/mcp?exaApiKey=k")
  })
})
