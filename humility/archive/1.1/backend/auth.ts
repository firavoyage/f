// request authentication.

import { createHash } from 'node:crypto'
import { parse } from 'yaml'
import { read } from 'utility/file'
import { auth_file } from 'action/path'
import { state } from 'backend/state'

export function auth(private_key?: string) {
  if (state.config.no_password != false) return true

  let auth_config = read_auth()
  if (!auth_config.private_key) return true

  let key = private_key ?? ''
  let hash = createHash('sha256').update(key).digest('hex')

  return key == auth_config.private_key || hash == auth_config.private_key
}

function read_auth(): Record<string, any> {
  try {
    return parse(read(auth_file)) ?? {}
  } catch {
    return {}
  }
}
