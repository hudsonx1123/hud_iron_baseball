// PROTOTYPE - NOT FOR PRODUCTION
// Question: 「讀投手、讀球場、打出去」在每局都變的怪球場裡，能不能讓人想再挑戰一局？
// Date: 2026-12-04
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- The run ----
  innings: { value: 9, min: 3, max: 12, step: 1 },            // innings to clear for the win
  outs_per_inning: { value: 3, min: 1, max: 5, step: 1 },     // outs before the inning (and the run) is lost
  need_base: { value: 1.6, min: 1, max: 4, step: 0.1 },       // runs needed in inning 2 (inning 1 is fixed: 2 runs)
  need_ramp: { value: 0.33, min: 0, max: 1, step: 0.01 },     // extra runs needed per inning after that
  need_bump_chance: { value: 0.3, min: 0, max: 1, step: 0.05 }, // chance an inning asks one run more
  runner_chance: { value: 0.35, min: 0, max: 1, step: 0.05 }, // chance each base starts an inning occupied
  late_out_from: { value: 6, min: 1, max: 12, step: 1 },      // from this inning an inning may start with 1 out
  late_out_chance: { value: 0.3, min: 0, max: 1, step: 0.05 },
  card_choices: { value: 3, min: 2, max: 5, step: 1 },        // cards offered after each inning
  tickets_per_run: { value: 1, min: 0, max: 5, step: 1 },     // meta currency per run scored
  tickets_per_inning: { value: 3, min: 0, max: 10, step: 1 }, // meta currency per inning cleared

  // ---- Pitching (m/s, seconds) ----
  pitch_speed: { value: 27, min: 18, max: 45, step: 0.5 },    // fastball speed in inning 1, m/s (27 = 97 km/h)
  speed_ramp: { value: 0.035, min: 0, max: 0.1, step: 0.005 },// fastball speed added per inning, as a fraction
  strike_chance: { value: 0.6, min: 0.2, max: 1, step: 0.05 },// chance a pitch is aimed in the zone
  curve_from: { value: 3, min: 1, max: 12, step: 1 },         // first inning with curveballs
  slider_from: { value: 4, min: 1, max: 12, step: 1 },        // first inning with sliders
  change_from: { value: 5, min: 1, max: 12, step: 1 },        // first inning with changeups
  windup_time: { value: 1.0, min: 0.4, max: 2, step: 0.05 },  // seconds from windup to release
  between_time: { value: 0.9, min: 0.2, max: 3, step: 0.1 },  // seconds between pitches
  intro_time: { value: 3.2, min: 1, max: 6, step: 0.1 },      // seconds the inning card shows (Space skips)
  call_time: { value: 0.9, min: 0.3, max: 2, step: 0.1 },     // seconds a ball/strike call shows
  result_time: { value: 1.7, min: 0.6, max: 4, step: 0.1 },   // seconds a play's result shows
  wind_pitch_factor: { value: 0.25, min: 0, max: 1, step: 0.05 }, // how much the wind pushes a pitch

  // ---- Batting ----
  reticle_speed: { value: 1.4, min: 0.5, max: 4, step: 0.1 }, // m/s the aim moves with the arrow keys
  contact_radius: { value: 0.2, min: 0.08, max: 0.4, step: 0.01 }, // m: aim-to-ball distance that still makes contact
  timing_window: { value: 0.085, min: 0.03, max: 0.2, step: 0.005 }, // s: how early or late a swing still connects
  swing_lead: { value: 0.09, min: 0.03, max: 0.2, step: 0.01 },// s from releasing the button to the bat over the plate
  swing_time: { value: 0.24, min: 0.1, max: 0.5, step: 0.01 }, // s the swing animation takes
  tap_time: { value: 0.15, min: 0.05, max: 0.4, step: 0.01 },  // s: a press shorter than this is a plain swing
  charge_time: { value: 0.8, min: 0.3, max: 2, step: 0.05 },   // s to a full charge
  charge_power: { value: 0.32, min: 0, max: 1, step: 0.02 },   // exit speed added by a full charge, as a fraction
  charge_radius_penalty: { value: 0.4, min: 0, max: 0.8, step: 0.05 }, // contact radius lost at full charge
  perfect_threshold: { value: 0.6, min: 0.3, max: 0.95, step: 0.05 }, // space and timing quality both above this = sweet spot
  ev_base: { value: 22, min: 10, max: 40, step: 0.5 },         // m/s exit speed of the weakest contact
  ev_q: { value: 21, min: 5, max: 40, step: 0.5 },             // m/s added by perfect contact
  perfect_bonus: { value: 0.1, min: 0, max: 0.4, step: 0.02 }, // extra exit speed on the sweet spot, as a fraction
  launch_base: { value: 14, min: -10, max: 35, step: 1 },      // degrees launch when the aim is dead centre on the ball
  launch_spread: { value: 36, min: 10, max: 60, step: 1 },     // degrees launch changes from the edge of the aim to the centre
  spray_timing: { value: 40, min: 10, max: 70, step: 1 },      // degrees the ball pulls or goes the other way from timing
  spray_offset: { value: 12, min: 0, max: 30, step: 1 },       // degrees from where the ball is in the aim
  hitstop: { value: 0.07, min: 0, max: 0.2, step: 0.01 },      // s the game freezes on a sweet-spot hit

  // ---- Ball physics (m, m/s, m/s^2) ----
  gravity: { value: 9.8, min: 3, max: 15, step: 0.1 },
  drag: { value: 0.004, min: 0, max: 0.01, step: 0.0005 },     // quadratic air drag
  ground_bounce: { value: 0.38, min: 0, max: 0.8, step: 0.02 },
  ground_friction: { value: 0.7, min: 0.3, max: 1, step: 0.02 },
  roll_decel: { value: 7, min: 1, max: 20, step: 0.5 },
  fence_line: { value: 84, min: 50, max: 120, step: 1 },       // m to the fence down the lines
  fence_center: { value: 100, min: 60, max: 140, step: 1 },    // m to the fence in centre field
  fence_height: { value: 3, min: 1, max: 8, step: 0.5 },
  wall_rest: { value: 0.35, min: 0, max: 1, step: 0.05 },      // how much a normal wall bounces the ball back

  // ---- Freak parks ----
  lowgrav_mult: { value: 0.55, min: 0.2, max: 1, step: 0.05 }, // gravity in the low-gravity park
  wind_strength: { value: 3.2, min: 0, max: 8, step: 0.1 },    // m/s^2 the wind pushes the ball
  wind_change_pitches: { value: 3, min: 1, max: 10, step: 1 }, // pitches between wind shifts
  spring_rest: { value: 1.15, min: 0.5, max: 2, step: 0.05 },  // the spring wall bounces harder than it is hit
  spring_height: { value: 5.5, min: 2, max: 10, step: 0.5 },   // m: the spring wall is taller
  roof_height: { value: 30, min: 12, max: 60, step: 1 },       // m to the top of the dome
  roof_rest: { value: 0.7, min: 0.2, max: 1.2, step: 0.05 },   // how much speed a ball keeps off the dome

  // ---- Fielding ----
  fielder_speed: { value: 7, min: 3, max: 12, step: 0.25 },    // m/s a fielder runs
  fielder_react: { value: 0.35, min: 0, max: 1, step: 0.05 },  // s before a fielder starts running
  fielder_reach: { value: 1.3, min: 0.3, max: 3, step: 0.1 },  // m a fielder can stretch or dive
  catch_height: { value: 2.8, min: 1.5, max: 4, step: 0.1 },   // m: a ball lower than this can be caught
  throw_speed: { value: 32, min: 15, max: 50, step: 1 },       // m/s a throw travels
  infield_radius: { value: 40, min: 25, max: 55, step: 1 },    // m: a ball fielded inside this is a ground ball
  run_first: { value: 4.3, min: 3, max: 6, step: 0.1 },        // s for the batter to reach first
  run_second: { value: 7.6, min: 5, max: 10, step: 0.1 },      // s: the fielders taking longer gives a double
  run_third: { value: 11.2, min: 8, max: 15, step: 0.1 },      // s: taking longer gives a triple
  run_anim: { value: 1.3, min: 0.5, max: 3, step: 0.1 },       // s the runners' animation takes
  sac_fly_depth: { value: 55, min: 30, max: 90, step: 1 },     // m: a catch deeper than this scores a runner from third
};
