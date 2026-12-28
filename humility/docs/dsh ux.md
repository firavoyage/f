dsh ux

# settings

```
general
  pref
    lang
    appearance
      dedicated boxes for l/d/sys
    font size 14px, desc of scope >
      text font
      code font
      code font size
      terminal font
      terminal font size
  chat experience
    default permission for new sessions
    work details: compact | standard | detailed (default) | verbose
    when to collapse work details: on completion | on next msg # as "Completed"
    replies after collapse: all replies | final ans only
    personalized recommendations # compliance?
    show coding view # trajectory, diffs, ...
    perf and usage: compact | = detailed 
  interactions
    send behavior: = queue | steer
    kb shortcuts
models
  ds api: api key missing # could not del
  or edit del
    api key # it takes envs smartly
    models
      default: all in the builtin catalog, unless you curate a list
      fetch avail
      add model
        id, name, context, max output
        input text (forced on), input img?
        reasoning levels # awkward
      advanced
        base url = or/api/v1
        retry: = default transient set | some in hardcoded transient set | all
          backoff
    apply # edit has to be applied. key write only.
  add model
    3p
      provider
      fields (key)
      models
      advanced settings
    custom
      id
      name
      protocol: oai | oai new | ant | g
      base url
      key
  aux models
    default aux model: auto default
      # auto = primary model i guess
      # what is default reasoning level?
      a list of "name middot or"
agent presets
  presets
    a few builtins, yaml declarations of building blocks
  custom
    let agent create one because it's not human editable
    redirect to creator mode, no prompt template
remocon
  just a login link
  pairing requests
  device management
    could not load # none existing actually, maybe
```

transient errors

```
Error codes

Empty response

Invalid tool arguments

# Malformed response

# Quota exceeded

Rate limited

Server error

# Stream closed early

Timeout

Network error
```

it uses html native select in settings.
