// async file and path utility.

import { access, appendFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import {
  basename as _basename,
  dirname as _dirname,
  extname as _extname,
  join as _join,
  resolve as _resolve,
} from 'node:path'

let data_folder: string
let config_folder: string
let cache_folder: string

export function init_desktop(app: string, xdg = false) {
  if (xdg) {
    data_folder = join(process.env.XDG_DATA_HOME ?? home('.local', 'share'), app)
    config_folder = join(process.env.XDG_CONFIG_HOME ?? home('.config'), app)
    cache_folder = join(process.env.XDG_CACHE_HOME ?? home('.cache'), app)
  } else {
    data_folder = home(`.${app}`, 'data')
    config_folder = home(`.${app}`, 'config')
    cache_folder = home(`.${app}`, 'cache')
  }
}

export function home(...parts: string[]) {
  return join(homedir(), ...parts)
}

export function data(...parts: string[]) {
  return join(data_folder, ...parts)
}

export function config(...parts: string[]) {
  return join(config_folder, ...parts)
}

export function cache(...parts: string[]) {
  return join(cache_folder, ...parts)
}

export function cwd() {
  return process.cwd()
}

export function join(...parts: string[]) {
  return _join(...parts)
}

export function resolve(...parts: string[]) {
  return _resolve(...parts)
}

export function basename(path: string, suffix?: string) {
  return _basename(path, suffix)
}

export function dirname(path: string) {
  return _dirname(path)
}

export function extname(path: string) {
  return _extname(path)
}

export function stemname(path: string) {
  return basename(path, extname(path))
}

export async function does_exist(path: string) {
  try {
    await access(path)
    return true
  } catch {
    return false
  }
}

export async function mkpath(path: string) {
  await mkdir(path, { recursive: true })
}

export async function read(path: string) {
  return readFile(path, 'utf8')
}

export async function write(path: string, content: string) {
  await mkpath(dirname(path))
  await writeFile(path, content, 'utf8')
}

export async function write_bytes(path: string, content: Uint8Array) {
  await mkpath(dirname(path))
  await writeFile(path, content)
}

export async function read_bytes(path: string) {
  return readFile(path)
}

export async function touch(path: string, initial_content = '') {
  if (await does_exist(path)) return
  await write(path, initial_content)
}

export async function append(path: string, content: string) {
  await touch(path)
  await appendFile(path, content)
}

init_desktop('humility')
