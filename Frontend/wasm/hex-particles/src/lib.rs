#![no_std]

use core::cell::UnsafeCell;
use core::f32::consts::{FRAC_PI_2, PI, TAU};
use core::panic::PanicInfo;

/// Exact number of glowing Hexagon particles rendered in the Home Header background.
pub const PARTICLE_COUNT: usize = 20;

/// Number of `f32` values written per particle into the zero-copy WASM render buffer:
/// `[x, y, radius, angle, alpha, glow, color_index, style_flag]`
pub const STRIDE: usize = 8;

const COLOR_PALETTE_LEN: u32 = 10;

#[panic_handler]
fn panic(_info: &PanicInfo) -> ! {
    loop {}
}

/// Range-reduced 7th-order minimax sine approximation (`no_std`, zero libm dependency).
fn fast_sin(mut x: f32) -> f32 {
    x %= TAU;
    if x > PI {
        x -= TAU;
    } else if x < -PI {
        x += TAU;
    }
    if x > FRAC_PI_2 {
        x = PI - x;
    } else if x < -FRAC_PI_2 {
        x = -PI - x;
    }
    let x2 = x * x;
    x * (1.0 - x2 * (1.0 / 6.0 - x2 * (1.0 / 120.0 - x2 * (1.0 / 5040.0))))
}

fn fast_cos(x: f32) -> f32 {
    fast_sin(x + FRAC_PI_2)
}

#[derive(Copy, Clone)]
struct HexParticle {
    x: f32,
    y: f32,
    vx: f32,
    vy: f32,
    radius: f32,
    angle: f32,
    spin: f32,
    base_alpha: f32,
    glow_base: f32,
    pulse_phase: f32,
    pulse_speed: f32,
    drift_phase: f32,
    color_index: u32,
    style_flag: f32,
}

impl HexParticle {
    const fn empty() -> Self {
        Self {
            x: 0.0,
            y: 0.0,
            vx: 0.0,
            vy: 0.0,
            radius: 16.0,
            angle: 0.0,
            spin: 0.0,
            base_alpha: 0.5,
            glow_base: 14.0,
            pulse_phase: 0.0,
            pulse_speed: 1.0,
            drift_phase: 0.0,
            color_index: 0,
            style_flag: 0.0,
        }
    }
}

struct ParticleEngine {
    width: f32,
    height: f32,
    elapsed: f32,
    particles: [HexParticle; PARTICLE_COUNT],
    render_buf: [f32; PARTICLE_COUNT * STRIDE],
}

impl ParticleEngine {
    const fn new() -> Self {
        Self {
            width: 1280.0,
            height: 736.0,
            elapsed: 0.0,
            particles: [HexParticle::empty(); PARTICLE_COUNT],
            render_buf: [0.0; PARTICLE_COUNT * STRIDE],
        }
    }

    fn init(&mut self, width: f32, height: f32, seed: u32) {
        self.width = if width > 1.0 { width } else { 1280.0 };
        self.height = if height > 1.0 { height } else { 736.0 };
        self.elapsed = 0.0;

        let mut rng = if seed == 0 { 0x5EED_CAFE } else { seed };
        let cols: usize = 5;
        let rows: usize = 4;
        let cell_w = self.width / (cols as f32);
        let cell_h = self.height / (rows as f32);

        let mut i = 0;
        while i < PARTICLE_COUNT {
            let col = i % cols;
            let row = i / cols;

            // Stratified 5x4 jittered placement keeps all 20 hexagons evenly distributed
            let jx = 0.16 + next_unit_f32(&mut rng) * 0.68;
            let jy = 0.16 + next_unit_f32(&mut rng) * 0.68;
            let x = (col as f32 + jx) * cell_w;
            let y = (row as f32 + jy) * cell_h;

            let speed_angle = next_unit_f32(&mut rng) * TAU;
            let speed = 11.0 + next_unit_f32(&mut rng) * 18.0;
            let radius = 12.0 + next_unit_f32(&mut rng) * 16.0;
            let spin_dir = if (i & 1) == 0 { 1.0 } else { -1.0 };
            let spin = spin_dir * (0.14 + next_unit_f32(&mut rng) * 0.28);

            self.particles[i] = HexParticle {
                x,
                y,
                vx: fast_cos(speed_angle) * speed,
                vy: fast_sin(speed_angle) * speed,
                radius,
                angle: next_unit_f32(&mut rng) * TAU,
                spin,
                base_alpha: 0.38 + next_unit_f32(&mut rng) * 0.3,
                glow_base: 10.0 + next_unit_f32(&mut rng) * 10.0,
                pulse_phase: next_unit_f32(&mut rng) * TAU,
                pulse_speed: 0.9 + next_unit_f32(&mut rng) * 1.15,
                drift_phase: next_unit_f32(&mut rng) * TAU,
                color_index: (i as u32) % COLOR_PALETTE_LEN,
                style_flag: if (i % 3) == 0 { 1.0 } else { 0.0 },
            };

            i += 1;
        }

        self.sync_render_buffer();
    }

    fn resize(&mut self, width: f32, height: f32) {
        let next_w = if width > 1.0 { width } else { 1.0 };
        let next_h = if height > 1.0 { height } else { 1.0 };
        let scale_x = next_w / if self.width > 1.0 { self.width } else { 1.0 };
        let scale_y = next_h / if self.height > 1.0 { self.height } else { 1.0 };

        self.width = next_w;
        self.height = next_h;

        let mut i = 0;
        while i < PARTICLE_COUNT {
            self.particles[i].x = clamp_f32(self.particles[i].x * scale_x, 0.0, next_w);
            self.particles[i].y = clamp_f32(self.particles[i].y * scale_y, 0.0, next_h);
            i += 1;
        }

        self.sync_render_buffer();
    }

    fn step(&mut self, dt_sec: f32) {
        // Clamp delta so background tab resumes never jump particles abruptly
        let dt = clamp_f32(dt_sec, 0.0, 0.05);
        self.elapsed += dt;

        let w = self.width;
        let h = self.height;

        let mut i = 0;
        while i < PARTICLE_COUNT {
            let p = &mut self.particles[i];
            let sway_x = fast_sin(self.elapsed * 0.55 + p.drift_phase) * 6.5;
            let sway_y = fast_cos(self.elapsed * 0.45 + p.drift_phase * 1.3) * 5.5;

            p.x += (p.vx + sway_x) * dt;
            p.y += (p.vy + sway_y) * dt;
            p.angle = (p.angle + p.spin * dt) % TAU;

            // Smooth toroidal edge wraparound with radius padding
            let pad = p.radius + 24.0;
            if p.x < -pad {
                p.x = w + pad;
            } else if p.x > w + pad {
                p.x = -pad;
            }

            if p.y < -pad {
                p.y = h + pad;
            } else if p.y > h + pad {
                p.y = -pad;
            }

            i += 1;
        }

        self.sync_render_buffer();
    }

    fn sync_render_buffer(&mut self) {
        let mut i = 0;
        while i < PARTICLE_COUNT {
            let p = &self.particles[i];
            let wave = 0.5 + 0.5 * fast_sin(self.elapsed * p.pulse_speed + p.pulse_phase);
            let alpha = clamp_f32(p.base_alpha + wave * 0.24, 0.22, 0.88);
            let glow = p.glow_base + wave * 8.0;

            let offset = i * STRIDE;
            self.render_buf[offset] = p.x;
            self.render_buf[offset + 1] = p.y;
            self.render_buf[offset + 2] = p.radius;
            self.render_buf[offset + 3] = p.angle;
            self.render_buf[offset + 4] = alpha;
            self.render_buf[offset + 5] = glow;
            self.render_buf[offset + 6] = p.color_index as f32;
            self.render_buf[offset + 7] = p.style_flag;

            i += 1;
        }
    }
}

fn clamp_f32(value: f32, min: f32, max: f32) -> f32 {
    if value < min {
        min
    } else if value > max {
        max
    } else {
        value
    }
}

/// Fast deterministic Xorshift32 PRNG returning a float in `[0.0, 1.0)`.
fn next_unit_f32(state: &mut u32) -> f32 {
    let mut x = *state;
    x ^= x << 13;
    x ^= x >> 17;
    x ^= x << 5;
    *state = x;
    ((x >> 8) as f32) * (1.0 / 16_777_216.0)
}

struct EngineCell(UnsafeCell<ParticleEngine>);
unsafe impl Sync for EngineCell {}

static ENGINE: EngineCell = EngineCell(UnsafeCell::new(ParticleEngine::new()));

#[unsafe(no_mangle)]
pub extern "C" fn particle_count() -> u32 {
    PARTICLE_COUNT as u32
}

#[unsafe(no_mangle)]
pub extern "C" fn particle_stride() -> u32 {
    STRIDE as u32
}

#[unsafe(no_mangle)]
pub extern "C" fn render_buffer_ptr() -> *const f32 {
    // SAFETY: Single-threaded WASM linear memory view read between step calls.
    unsafe { (*ENGINE.0.get()).render_buf.as_ptr() }
}

#[unsafe(no_mangle)]
pub extern "C" fn init_particles(width: f32, height: f32, seed: u32) {
    // SAFETY: Single-threaded WASM entrypoint.
    unsafe {
        (*ENGINE.0.get()).init(width, height, seed);
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn resize_bounds(width: f32, height: f32) {
    // SAFETY: Single-threaded WASM entrypoint.
    unsafe {
        (*ENGINE.0.get()).resize(width, height);
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn step_particles(dt_sec: f32) {
    // SAFETY: Single-threaded WASM entrypoint.
    unsafe {
        (*ENGINE.0.get()).step(dt_sec);
    }
}
