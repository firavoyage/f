# how to use native tool calls on openrouter in js dep free

3:07 AM

### how to use native tool calls on openrouter in js dep free

To use native tool calling on OpenRouter in JavaScript without any external dependencies, send standard HTTP `POST` requests using the built-in **`fetch`** API to the **`https://openrouter.ai/api/v1/chat/completions`** endpoint. OpenRouter standardizes tool calling across models using the OpenAI-compatible JSON schema format. [](https://openrouter.ai/docs/guides/features/tool-calling)

#### How the Tool-Calling Loop Works

* **Define your tools.** Pass an array of tool objects in the `tools` parameter using standard JSON Schema to describe the function name, purpose, and expected arguments. [](https://tonsofskills.com/skills/openrouter-function-calling/)
* **Send the initial request.** Include your `messages` and `tools` in the request body to a model that supports tool use (check the OpenRouter Supported Models List to filter compatible models). [](https://openrouter.ai/docs/guides/features/tool-calling)
* **Execute requested functions.** If the model decides to call a tool, it returns a `tool_calls` array on the assistant message instead of plain text. Parse the JSON arguments, run your local JavaScript function, and append both the assistant's message and a `role: "tool"` result message back to your conversation history. [](https://openrouter.ai/blog/tutorials/tool-calling/)
* **Get the final answer.** Send the updated `messages` array back to OpenRouter so the model can read the function output and generate its final reply. [](https://openrouter.ai/blog/tutorials/tool-calling/)

---

#### Complete Dependency-Free Example (Node.js 18+ or Browser)

javascript

```
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";

// 1. Define your local JavaScript function(s)
const localFunctions = {
  getWeather: ({ location, unit = "fahrenheit" }) => {
    // Replace with real API logic
    return { location, temperature: unit === "celsius" ? 22 : 72, unit, condition: "sunny" };
  },
};

// 2. Define the JSON Schema tool definitions for OpenRouter
const tools = [
  {
    type: "function",
    function: {
      name: "getWeather",
      description: "Get the current weather for a given city.",
      parameters: {
        type: "object",
        properties: {
          location: {
            type: "string",
            description: "The city and state, e.g. San Francisco, CA",
          },
          unit: {
            type: "string",
            enum: ["celsius", "fahrenheit"],
          },
        },
        required: ["location"],
      },
    },
  },
];

// Helper to call OpenRouter via native fetch
async function callOpenRouter(messages) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview", // Any tool-capable model
      messages,
      tools,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenRouter API error (${response.status}): ${await response.text()}`);
  }

  const data = await response.json();
  return data.choices[0].message;
}

// 3. Run the agentic tool-calling loop
async function runConversation(userPrompt) {
  const messages = [{ role: "user", content: userPrompt }];

  while (true) {
    const assistantMessage = await callOpenRouter(messages);
    messages.push(assistantMessage);

    // If the model did not request any tools, return its final text response
    if (!assistantMessage.tool_calls || assistantMessage.tool_calls.length === 0) {
      return assistantMessage.content;
    }

    // Execute every tool call requested by the model
    for (const toolCall of assistantMessage.tool_calls) {
      const fnName = toolCall.function.name;
      const fnArgs = JSON.parse(toolCall.function.arguments);

      const fn = localFunctions[fnName];
      const result = fn ? await fn(fnArgs) : { error: `Unknown function: ${fnName}` };

      // Append the tool output matched by tool_call_id
      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(result),
      });
    }
  }
}

// Example usage
runConversation("What is the weather like in San Francisco right now?")
  .then(console.log)
  .catch(console.error);

```



#### Key Implementation Details

* **Preserve the assistant turn verbatim.** Always push the exact `assistantMessage` object (containing `tool_calls`) into `messages` before pushing the `role: "tool"` messages, as providers require the IDs to match.
* **Stringify tool outputs.** The `content` field of a `role: "tool"` message must always be a string, so wrap object returns with `JSON.stringify()`.
* **Use server-side built-in tools if needed.** OpenRouter also supports native server-side tools—such as `{ type: "openrouter:web_search" }` or `{ type: "openrouter:datetime" }`—which OpenRouter executes automatically without requiring a client-side loop (see the [OpenRouter Server Tools Guide](https://openrouter.ai/docs/guides/features/server-tools)). [](https://openrouter.ai/blog/announcements/agentic-web-tools/)

If you are looking to implement **streaming** (`stream: true`) alongside tool calls or use OpenRouter's newer **`/api/v1/responses` endpoint**, let me know and I can provide the dependency-free `fetch` code for that setup!

+3

* [](https://openrouter.ai/blog/announcements/agentic-web-tools/)  
OpenRouter  
Consistent Web Search and Fetch Across Every Model - OpenRouter  
When a model decides to use one, OpenRouter executes it server-side and returns the result to the model without requiring any clie...
* [](https://openrouter.ai/docs/guides/features/tool-calling)  
OpenRouter  
Tool & Function Calling - Use Tools with OpenRouter  
OpenRouter standardizes the tool calling interface across models and providers, making it easy to integrate external tools with an...
* [](https://openrouter.ai/docs/guides/features/server-tools)  
OpenRouter  
Server Tools - Model  
Anthropic-style bash tool with optional sandboxed server-side execution. Exa, Parallel, Perplexity, and provider-native search app...

Show all

## what do payloads look like

what do payloads look like

3:08 AM

### what do payloads look like

When using OpenRouter's `/api/v1/chat/completions` endpoint, a standard tool-calling flow consists of **four distinct JSON payloads** across two round-trip HTTP requests.

#### 1\. Initial Request Payload (Client → OpenRouter)

You send the user's prompt alongside the `tools` array defining your functions in JSON Schema.

json

```
{
  "model": "google/gemini-3-flash-preview",
  "messages": [
    {
      "role": "user",
      "content": "What is the weather like in San Francisco right now?"
    }
  ],
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "getWeather",
        "description": "Get the current weather for a given city.",
        "parameters": {
          "type": "object",
          "properties": {
            "location": {
              "type": "string",
              "description": "The city and state, e.g. San Francisco, CA"
            },
            "unit": {
              "type": "string",
              "enum": ["celsius", "fahrenheit"]
            }
          },
          "required": ["location"]
        }
      }
    }
  ]
}

```



#### 2\. First Response Payload (OpenRouter → Client)

Instead of answering in text, the model sets `finish_reason` to `"tool_calls"` and returns a `tool_calls` array inside `choices[0].message`. Notice that `arguments` is a **JSON-encoded string**, not a parsed object.

json

```
{
  "id": "gen-1735689000-abc123xyz",
  "model": "google/gemini-3-flash-preview",
  "choices": [
    {
      "index": 0,
      "finish_reason": "tool_calls",
      "message": {
        "role": "assistant",
        "content": null,
        "tool_calls": [
          {
            "id": "call_987654321",
            "type": "function",
            "function": {
              "name": "getWeather",
              "arguments": "{\"location\":\"San Francisco, CA\",\"unit\":\"fahrenheit\"}"
            }
          }
        ]
      }
    }
  ]
}

```



#### 3\. Follow-Up Request Payload (Client → OpenRouter)

After executing `getWeather()` locally, you append **both** the exact `assistant` message you received and a new `tool` message with a matching `tool_call_id`.

json

```
{
  "model": "google/gemini-3-flash-preview",
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "getWeather",
        "description": "Get the current weather for a given city.",
        "parameters": {
          "type": "object",
          "properties": {
            "location": { "type": "string" },
            "unit": { "type": "string", "enum": ["celsius", "fahrenheit"] }
          },
          "required": ["location"]
        }
      }
    }
  ],
  "messages": [
    {
      "role": "user",
      "content": "What is the weather like in San Francisco right now?"
    },
    {
      "role": "assistant",
      "content": null,
      "tool_calls": [
        {
          "id": "call_987654321",
          "type": "function",
          "function": {
            "name": "getWeather",
            "arguments": "{\"location\":\"San Francisco, CA\",\"unit\":\"fahrenheit\"}"
          }
        }
      ]
    },
    {
      "role": "tool",
      "tool_call_id": "call_987654321",
      "content": "{\"location\":\"San Francisco, CA\",\"temperature\":72,\"unit\":\"fahrenheit\",\"condition\":\"sunny\"}"
    }
  ]
}

```



#### 4\. Final Response Payload (OpenRouter → Client)

The model reads the `tool` message, synthesizes the final response, and sets `finish_reason` to `"stop"`.

json

```
{
  "id": "gen-1735689005-def456uvw",
  "model": "google/gemini-3-flash-preview",
  "choices": [
    {
      "index": 0,
      "finish_reason": "stop",
      "message": {
        "role": "assistant",
        "content": "It is currently 72°F and sunny in San Francisco, CA."
      }
    }
  ]
}

```



Would you like to see what the **Server-Sent Events (SSE) streaming chunks** look like when `stream: true` is enabled, or how **parallel tool calls** (multiple tools requested at once) are structured?

## what if you stream

what if you stream

3:10 AM

### what if you stream

When `stream: true` is added to your request, OpenRouter streams the response using **Server-Sent Events (SSE)** (`data: {...}\n\n`). Instead of receiving a single complete `message` object, you receive incremental **`delta`** chunks that you must reassemble in memory before parsing `arguments` as JSON.

#### 1\. What the Streaming Chunks Look Like

The first chunk containing a tool call delivers the `id` and `function.name`, while subsequent chunks stream fragments of the `function.arguments` string indexed by `index`.

text

```
data: {"id":"gen-123","choices":[{"index":0,"delta":{"role":"assistant","content":null,"tool_calls":[{"index":0,"id":"call_987654321","type":"function","function":{"name":"getWeather","arguments":""}}]},"finish_reason":null}]}

data: {"id":"gen-123","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"arguments":"{\"location\":"}}]},"finish_reason":null}]}

data: {"id":"gen-123","choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"arguments":"\"San Francisco, CA\"}"}}]},"finish_reason":null}]}

data: {"id":"gen-123","choices":[{"index":0,"delta":{},"finish_reason":"tool_calls"}]}

data: [DONE]

```



* **Track by `index`:** Models can stream multiple parallel tool calls at once, so always group incoming fragments by `toolCallDelta.index` (e.g., `0`, `1`).
* **Wait for `[DONE]` or `finish_reason`:** Never call `JSON.parse()` on `arguments` until the stream completes, because intermediate chunks contain incomplete JSON strings.

---

#### 2\. Dependency-Free Streaming Implementation in JS

Using native `fetch`, `response.body.getReader()`, and `TextDecoder`, you can parse the SSE stream, print text tokens live as they arrive, and assemble any tool calls cleanly.

javascript

```
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const ENDPOINT = "https://openrouter.ai";

const localFunctions = {
  getWeather: ({ location, unit = "fahrenheit" }) => ({
    location,
    temperature: unit === "celsius" ? 22 : 72,
    unit,
    condition: "sunny",
  }),
};

const tools = [
  {
    type: "function",
    function: {
      name: "getWeather",
      description: "Get the current weather for a given city.",
      parameters: {
        type: "object",
        properties: {
          location: { type: "string" },
          unit: { type: "string", enum: ["celsius", "fahrenheit"] },
        },
        required: ["location"],
      },
    },
  },
];

// Streams a single turn and returns the fully assembled assistant message
async function streamOpenRouterTurn(messages, onTextChunk) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages,
      tools,
      stream: true,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenRouter error (${response.status}): ${await response.text()}`);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  // Accumulators for the final assembled message
  let content = "";
  const toolCallsMap = new Map();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    // Keep the last potentially incomplete line in the buffer
    buffer = lines.pop() || "";

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("data: ")) continue;

      const data = trimmed.slice(6);
      if (data === "[DONE]") continue;

      const parsed = JSON.parse(data);
      const delta = parsed.choices?.[0]?.delta;
      if (!delta) continue;

      // 1. Handle streamed text tokens
      if (delta.content) {
        content += delta.content;
        onTextChunk?.(delta.content);
      }

      // 2. Accumulate streamed tool call fragments by index
      if (delta.tool_calls) {
        for (const tc of delta.tool_calls) {
          if (!toolCallsMap.has(tc.index)) {
            toolCallsMap.set(tc.index, {
              id: tc.id || "",
              type: tc.type || "function",
              function: { name: "", arguments: "" },
            });
          }

          const existing = toolCallsMap.get(tc.index);
          if (tc.id) existing.id = tc.id;
          if (tc.function?.name) existing.function.name += tc.function.name;
          if (tc.function?.arguments) existing.function.arguments += tc.function.arguments;
        }
      }
    }
  }

  // Build the standard assistant message object to append to history
  const assistantMessage = {
    role: "assistant",
    content: content || null,
  };

  if (toolCallsMap.size > 0) {
    assistantMessage.tool_calls = Array.from(toolCallsMap.values());
  }

  return assistantMessage;
}

// Full agentic loop with streaming output
async function runStreamingConversation(userPrompt) {
  const messages = [{ role: "user", content: userPrompt }];

  while (true) {
    const assistantMessage = await streamOpenRouterTurn(messages, (chunk) => {
      process.stdout.write(chunk); // Streams final answer tokens in real time
    });

    messages.push(assistantMessage);

    if (!assistantMessage.tool_calls?.length) {
      console.log(); // Newline after final streamed text
      return;
    }

    for (const toolCall of assistantMessage.tool_calls) {
      const fnName = toolCall.function.name;
      const fnArgs = JSON.parse(toolCall.function.arguments);
      const result = await localFunctions[fnName](fnArgs);

      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(result),
      });
    }
  }
}

runStreamingConversation("What is the weather in San Francisco and Tokyo?");

```



#### Key Streaming Gotchas

* **Buffer split lines:** Network packets frequently split a `data: {...}` JSON line in half; keeping `lines.pop()` in `buffer` prevents `JSON.parse` crashes.
* **Empty `content`:** When a model decides to call a tool, `content` remains empty (`""`). Set `content: content || null` on the reassembled `assistantMessage` so strict providers (like Anthropic or OpenAI via OpenRouter) accept the message history on the next turn.
* **OpenRouter comment lines:** OpenRouter occasionally sends keep-alive comments like `: OPENROUTER PROCESSING`. Checking `if (!trimmed.startsWith("data: ")) continue;` safely ignores them.

Would you like to see how to handle **aborting streams with `AbortController`**, or how **reasoning/thinking tokens** (`delta.reasoning`) appear in streaming payloads for reasoning models?

## where will you see tool calls when you stream on payload

where will you see tool calls when you stream on payload

3:10 AM

### where will you see tool calls when you stream on payload

In a streaming SSE payload, tool calls appear inside **`choices[0].delta.tool_calls`** (instead of `choices[0].message.tool_calls` in non-streaming mode).

#### Exact Path in the JSON Chunk

javascript

```
chunk.choices[0].delta.tool_calls

```



#### Anatomy of a Streaming Tool-Call Chunk

Each `data: {...}` line containing tool data has this exact structure:

json

```
{
  "id": "gen-1735689000-abc123xyz",
  "object": "chat.completion.chunk",
  "created": 1735689000,
  "model": "google/gemini-3-flash-preview",
  "choices": [
    {
      "index": 0,
      "delta": {
        "role": "assistant",
        "content": null,
        "tool_calls": [
          {
            "index": 0,
            "id": "call_987654321",
            "type": "function",
            "function": {
              "name": "getWeather",
              "arguments": "{\"location\":"
            }
          }
        ]
      },
      "finish_reason": null
    }
  ]
}

```



#### How the Fields Arrive Across Chunks

* **First tool chunk:** Contains `index`, `id`, `type: "function"`, and `function.name` (plus an empty or partial `function.arguments`).
* **Middle tool chunks:** Only contain `index` and the next substring fragment of `function.arguments` (`id`, `type`, and `name` are omitted).
* **Final tool chunk:** `delta` becomes `{}` and `choices[0].finish_reason` changes from `null` to **`"tool_calls"`**.

#### Quick Comparison: Non-Streaming vs. Streaming

| Property              | Non-Streaming (stream: false)                 | Streaming (stream: true)                                                 |
| --------------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| **Container**         | choices\[0\].message                          | choices\[0\].delta                                                       |
| **Tool calls path**   | choices\[0\].message.tool\_calls              | choices\[0\].delta.tool\_calls                                           |
| **Arguments format**  | Complete JSON string in one object            | Split across multiple chunks; matched by tool\_calls\[\].index           |
| **Completion signal** | choices\[0\].finish\_reason === "tool\_calls" | choices\[0\].finish\_reason === "tool\_calls" followed by data: \[DONE\] |

Are you seeing a **different payload shape** (for instance, from OpenRouter's `/api/v1/responses` beta endpoint or a specific model like Claude/DeepSeek), or would you like help debugging a specific stream output?

## can you get the complete tool call on the last payload

can you get the complete tool call on the last payload

3:11 AM

### can you get the complete tool call on the last payload

 \[Highlight start\] **No—the final chunk has an empty `delta` (`{}`)** and only sets \[Highlight end\] `finish_reason: "tool_calls"`; OpenRouter does not send a summary chunk containing the reassembled tool call at the end of a stream.

#### What the Last Payload Actually Contains

When the stream finishes generating a tool call, the final JSON event looks like this:

json

```
{
  "id": "gen-1735689000-abc123xyz",
  "object": "chat.completion.chunk",
  "choices": [
    {
      "index": 0,
      "delta": {},
      "finish_reason": "tool_calls"
    }
  ]
}

```



#### Why You Must Accumulate Chunks Manually

* **Arguments arrive piecemeal:** Each `delta.tool_calls` chunk only contains the _new_ characters generated for `function.arguments` (e.g., `"{\"location\":"` in chunk 2, `"\"San Francisco\"}"` in chunk 3).
* **Metadata arrives once:** Fields like `id` and `function.name` are typically only sent in the **first** chunk for that tool call's `index` and are omitted from later chunks.
* **The last chunk is a signal, not a summary:** Seeing `finish_reason === "tool_calls"` (or `data: [DONE]`) is simply your trigger to stop listening and parse the string you concatenated from the earlier chunks.

#### Minimal Accumulation Pattern

javascript

```
const toolCalls = {};

// Inside your SSE chunk loop:
for (const tc of chunk.choices?.?.delta?.tool_calls ?? []) {
  toolCalls[tc.index] ??= { id: "", type: "function", function: { name: "", arguments: "" } };
  if (tc.id) toolCalls[tc.index].id = tc.id;
  if (tc.function?.name) toolCalls[tc.index].function.name += tc.function.name;
  if (tc.function?.arguments) toolCalls[tc.index].function.arguments += tc.function.arguments;
}

// Once chunk.choices?.?.finish_reason === "tool_calls":
const completeToolCalls = Object.values(toolCalls);

```



If you are looking for a **single complete payload** without managing chunk concatenation, let me know if you'd like to see how to toggle `stream: false` only for tool-planning turns or use OpenRouter's **`/api/v1/responses` endpoint**, which emits a dedicated `response.function_call_arguments.done` event with the full string!

## is arguments partial text of json

is arguments partial text of json

3:12 AM

### is arguments partial text of json

 \[Highlight start\] **Yes—in streaming mode, `function.arguments` is literally a sliced substring of a JSON string** \[Highlight end\] , not valid JSON on its own until all chunks are concatenated.

#### How It Splits Across Chunks

Because the model generates tokens one piece at a time, the JSON object gets chopped mid-syntax (even mid-word or mid-escape sequence):

text

```
Chunk 1: "{\"loc"
Chunk 2: "ation\": \"San "
Chunk 3: "Francisco, CA\", "
Chunk 4: "\"unit\": \"celsius\"}"

```



* **Invalid mid-stream:** Calling `JSON.parse('{"loc')` on an individual chunk throws a `SyntaxError: Unterminated string in JSON`.
* **Valid only at the end:** Concatenating all chunks produces `'{"location": "San Francisco, CA", "unit": "celsius"}'`, which `JSON.parse()` converts into a real JS object once `finish_reason === "tool_calls"` arrives.

#### Edge Case: Empty Arguments

If a function takes **no parameters** (`parameters: { type: "object", properties: {} }`), the concatenated string is usually `"{}"`—or occasionally `""` (empty string) depending on the underlying model. Using a fallback prevents `JSON.parse("")` from crashing:

javascript

```
const args = JSON.parse(toolCall.function.arguments || "{}");

```



If you are trying to **parse partial JSON in real time** (for example, to render UI previews while arguments are still streaming), let me know and I can share a tiny dependency-free auto-closing JSON helper!

## what if they cancel this tool call

what if they cancel this tool call

3:13 AM

### what if they cancel this tool call

If the user cancels a tool call (for example, by clicking "Stop" in your UI, rejecting a tool permission prompt, or timing out),  \[Highlight start\] **you must clean up the `messages` history before sending another turn** \[Highlight end\] —otherwise the next API request will fail with a `400 Bad Request` error.

Providers enforce a strict rule: **every `assistant` message containing `tool_calls` must be immediately followed by matching `role: "tool"` messages for every `tool_call.id`**.

There are two ways to handle cancellation depending on _when_ the user cancels:

---

#### Scenario 1: Cancelled Mid-Stream (Before Execution)

If the user aborts the `fetch` stream via `AbortController` while the model is still streaming the tool call, **do not save the partial `assistant` message to `messages`**. Simply discard the incomplete stream state so the conversation history ends cleanly on the last completed message.

javascript

```
const controller = new AbortController();

// Pass controller.signal to fetch(..., { signal: controller.signal })
// When user clicks "Cancel":
controller.abort();

```



---

#### Scenario 2: Cancelled After Stream Finishes (User Rejects Tool Execution)

If the model already finished requesting the tool call (e.g., `deleteFile` or `sendEmail`) and your app pauses to ask the user _"Allow this action?"_, and the user clicks **Deny / Cancel**, you have two clean options:

##### Option A: Send a Synthetic "Cancelled" Tool Result (Recommended)

Keep the `assistant` message in `messages`, and push a `role: "tool"` message explaining that the user declined it. This satisfies the API schema **and** lets the model gracefully acknowledge the cancellation.

javascript

```
// 1. Keep the assistant's tool-call request in history
messages.push(assistantMessage);

// 2. For every requested tool call, supply a "cancelled" tool response
for (const toolCall of assistantMessage.tool_calls) {
  messages.push({
    role: "tool",
    tool_call_id: toolCall.id,
    content: JSON.stringify({
      status: "cancelled",
      message: "User declined to run this tool.",
    }),
  });
}

// 3. Optionally let the model respond to the cancellation, or wait for the next user prompt

```



##### Option B: Roll Back the Assistant Turn

If you don't want the model to respond to the cancellation at all, **pop/omit the `assistantMessage` with `tool_calls` from `messages`** entirely. The conversation reverts to the state right before the model asked to call the tool, allowing the user to type a new prompt safely.

---

#### What Happens If You Don't Handle It?

If you leave an `assistant` message with `tool_calls` at the end of `messages` and append a new `role: "user"` message on the next turn, OpenRouter (and upstream providers like OpenAI, Anthropic, and Gemini) will reject the payload:

> `An assistant message with 'tool_calls' must be followed by tool messages responding to each 'tool_call_id'.`

Would you like to see a complete dependency-free example combining **`AbortController` stream cancellation** with a **human-in-the-loop approval prompt**?
