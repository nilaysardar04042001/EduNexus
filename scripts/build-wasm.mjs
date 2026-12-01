import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'

const ROOT_DIR = resolve(import.meta.dirname, '..')
const CRATE_DIR = join(ROOT_DIR, 'Frontend', 'wasm', 'hex-particles')
const CARGO_MANIFEST = join(CRATE_DIR, 'Cargo.toml')
const BUILT_WASM = join(
  CRATE_DIR,
  'target',
  'wasm32-unknown-unknown',
  'release',
  'edunexus_hex_particles.wasm',
)
const PUBLIC_WASM_DIR = join(ROOT_DIR, 'Frontend', 'public', 'wasm')
const OUTPUT_WASM = join(PUBLIC_WASM_DIR, 'hex_particles.wasm')

function resolveCargoBinary() {
  const cargoExe = process.platform === 'win32' ? 'cargo.exe' : 'cargo'
  const userCargo = join(homedir(), '.cargo', 'bin', cargoExe)
  return existsSync(userCargo) ? userCargo : cargoExe
}

const cargoBin = resolveCargoBinary()
const result = spawnSync(
  cargoBin,
  ['build', '--manifest-path', CARGO_MANIFEST, '--target', 'wasm32-unknown-unknown', '--release'],
  { stdio: 'inherit' },
)

if (result.error) {
  console.error('[WASM] Failed to invoke cargo:', result.error.message)
  process.exit(1)
}

if (result.status !== 0) {
  process.exit(result.status ?? 1)
}

mkdirSync(PUBLIC_WASM_DIR, { recursive: true })
copyFileSync(BUILT_WASM, OUTPUT_WASM)

const sizeKb = (statSync(OUTPUT_WASM).size / 1024).toFixed(2)
console.log(`[WASM] Compiled Rust hex-particles -> Frontend/public/wasm/hex_particles.wasm (${sizeKb} kB)`)
