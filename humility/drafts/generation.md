utility/generation

read `archive/1.3/utility/generate.ts`, `archive/1.3/action/type.ts`, `docs/openrouter.md`

write `utility/generation.ts`

```
generate_openrouter(options, listeners, abort_signal)
```

```
options:
base_url, key, model, messages
reasoning_effort
tools
...
```

listeners just include `stream_message(delta)` `update_message(message)`.

abort signal is native.

it returns 

just export all types in the same file wo type file or declare global.

it should support multi modalities such as image.
that is, the message content is not simple string.

it does not parse serialized binaries itself and just take and output text payload.
