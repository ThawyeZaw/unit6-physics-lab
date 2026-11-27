export type CorePracticalId =
  | 'cp09'
  | 'cp10'
  | 'cp11'
  | 'cp12'
  | 'cp13'
  | 'cp14'
  | 'cp15'
  | 'cp16';

export interface ApparatusItem {
  name: string;
  detail: string;
}

export interface MethodStep {
  instruction: string;
  examReason: string;
}

export interface ExamQuestionItem {
  id: string;
  marks: number;
  prompt: string;
  markScheme: { code: string; point: string }[];
  trap: string;
}

export interface CorePracticalData {
  id: CorePracticalId;
  number: number;
  code: string;
  title: string;
  shortTitle: string;
  unitRef: string;
  specNumber: string;
  summary: string;
  variables: {
    independent: string;
    dependent: string;
    controlled: string[];
  };
  apparatus: ApparatusItem[];
  method: MethodStep[];
  theory: {
    mainEquation: string;
    linearisedForm: string;
    graphAxes: string;
    gradientMeaning: string;
    interceptMeaning: string;
    keyNotes: string[];
  };
  studyNoteCorrection?: {
    title: string;
    detail: string;
  };
  tipsAndImprovements: string[];
  safetyPrecautions: string[];
  quickCheck: ExamQuestionItem[];
}

export const CORE_PRACTICALS: CorePracticalData[] = [
  {
    id: 'cp09',
    number: 9,
    code: 'CP 09',
    title: 'Investigate the Relationship Between Force Exerted on an Object and Its Change of Momentum',
    shortTitle: 'Force & Change of Momentum',
    unitRef: 'Unit 4 — 4.3 Further Mechanics',
    specNumber: 'Spec #82',
    summary:
      'Use a falling mass hanger over a bench pulley to accelerate a trolley of constant total mass M through a light gate, verifying impulse FΔt = Δp (mgT = Mv).',
    variables: {
      independent: 'Accelerating force F = mg (changed by transferring 10 g masses from trolley to hanger)',
      dependent: 'Final velocity v = L/t through the light gate and travel time T',
      controlled: [
        'Total accelerating system mass M (trolley + string + hanger + all 10 g masses)',
        'Distance d travelled by the trolley from rest to the light gate',
        'Length L of the interrupt card and friction-compensated incline angle'
      ]
    },
    apparatus: [
      { name: 'Dynamics trolley + interrupt card (length L)', detail: 'Card length measured with vernier calipers (±0.1 mm) or ruler (±0.5 mm)' },
      { name: 'Slotted masses (five 10 g) & mass hanger', detail: 'Transferred between trolley and hanger so total mass M stays constant' },
      { name: 'Runway & bench pulley', detail: 'Pulley clamped overhanging bench edge; runway slightly inclined to compensate friction' },
      { name: 'Light gate & data logger / timer', detail: 'Measures interrupt time t (typically ±0.001 s) for v = L/t' },
      { name: 'Stop clock', detail: 'Measures time T from release until hanger reaches floor / trolley passes light gate' },
      { name: 'Metre ruler & digital mass balance', detail: 'Ruler (resolution 1 mm) for d; balance (resolution 0.1 g or 1 g) for M and m' }
    ],
    method: [
      {
        instruction: 'Slightly incline the runway so a pushed trolley runs at constant velocity without the hanger attached.',
        examReason: 'Friction compensation removes the systematic opposing friction force so the resultant accelerating force is solely mg.'
      },
      {
        instruction: 'Attach the bench pulley overhanging the bench edge. Tie string from trolley over pulley to mass hanger resting on the floor.',
        examReason: 'Ensures string stays parallel to the runway and hanger reaches the floor cleanly as the trolley enters the light gate.'
      },
      {
        instruction: 'Pull trolley back until hanger is lifted near the pulley; place all five 10 g masses on the trolley.',
        examReason: 'Total mass M of the whole moving system (trolley + hanger + string + all masses) remains identical across every run.'
      },
      {
        instruction: 'Measure distance d to the light gate, interrupt card length L, and total system mass M.',
        examReason: 'Needed to compute v = L/t and theoretical ratio M/g.'
      },
      {
        instruction: 'Release the trolley from rest and simultaneously start the stop clock; record time T to reach the light gate and light-gate time t.',
        examReason: 'Avoids pushing the trolley (initial velocity u = 0 so Δp = Mv).'
      },
      {
        instruction: 'Transfer one 10 g mass from the trolley onto the hanger and repeat for all five masses (plus repeats at each m).',
        examReason: 'Increases accelerating force mg while keeping total mass M constant; repeating reduces random error in T.'
      }
    ],
    theory: {
      mainEquation: 'F Δt = Δp  ⇒  mgT = Mv  (where v = L / t)',
      linearisedForm: 'mT = (M / g) · v',
      graphAxes: 'Plot mT (y-axis, kg s) against v (x-axis, m s⁻¹)',
      gradientMeaning: 'Gradient = mT / v = M / g (compare directly with measured M / 9.81)',
      interceptMeaning: 'y-intercept = 0 (straight line through the origin; non-zero intercept indicates uncompensated friction)',
      keyNotes: [
        'Total mass M MUST include the trolley, string, hanger, and all 5 × 10 g masses — because all of them accelerate together.',
        'If steepest and shallowest lines of best fit through error bars enclose the calculated M/g, Newton’s second law is confirmed within experimental uncertainty.'
      ]
    },
    tipsAndImprovements: [
      'Slightly incline the runway to compensate for friction between trolley wheels and track.',
      'Use two light gates or a motion sensor / data logger to eliminate human reaction-time error in measuring T with a stop clock.',
      'Check that the string stays parallel to the runway and does not stretch.',
      'Ensure the mass hanger hits the floor just after (or exactly as) the interrupt card clears the light gate so it does not decelerate early.'
    ],
    safetyPrecautions: [
      'Do not stand underneath the hanging mass hanger; place a cushioned pad on the floor to catch falling masses.',
      'Catch the trolley at the end of the runway so it does not fall off the bench.'
    ],
    quickCheck: [
      {
        id: 'cp09-q1',
        marks: 3,
        prompt: 'Explain why masses are transferred from the trolley to the hanger rather than simply adding new masses to the hanger.',
        markScheme: [
          { code: 'MP1', point: 'To keep the total accelerating mass M of the system constant.' },
          { code: 'MP2', point: 'In mgT = Mv, only the accelerating force mg should vary as the independent variable.' },
          { code: 'MP3', point: 'So that a graph of mT against v is a straight line with constant gradient M/g (a fair test).' }
        ],
        trap: 'Writing "to make it a fair test" without stating WHICH quantity (total mass M) is kept constant earns 0–1 marks.'
      },
      {
        id: 'cp09-q2',
        marks: 2,
        prompt: 'A student plots mT against v and obtains a straight line with a negative y-intercept. State the likely cause and how to correct it.',
        markScheme: [
          { code: 'MP1', point: 'Systematic error caused by uncompensated friction between the trolley and runway (trolley accelerates less than predicted).' },
          { code: 'MP2', point: 'Slightly tilt/incline the runway until a pushed trolley moves at constant velocity before attaching the hanger.' }
        ],
        trap: 'Never blame "human error" — a straight line shifted from the origin is always a systematic effect such as friction.'
      }
    ]
  },
  {
    id: 'cp10',
    number: 10,
    code: 'CP 10',
    title: 'Use ICT to Analyse Collisions Between Small Spheres',
    shortTitle: '2D Sphere Collisions (ICT)',
    unitRef: 'Unit 4 — 4.3 Further Mechanics',
    specNumber: 'Spec #84',
    summary:
      'Film glancing 2D collisions between ball bearings from a bird’s-eye view alongside perpendicular metre rulers, then track frame-by-frame to test conservation of linear momentum in x and y.',
    variables: {
      independent: 'Impact parameter / collision angle (or initial speed and sphere masses m₁, m₂)',
      dependent: 'Final velocities v₁, v₂ and scattering angles θ₁, θ₂ (resolved into x and y components)',
      controlled: [
        'Camera height and perpendicular alignment (avoid parallax distortion)',
        'Horizontal, level tabletop checked with a spirit level',
        'Frame rate (fps) and calibration scale along both orthogonal axes'
      ]
    },
    apparatus: [
      { name: 'Two small spheres (e.g. steel ball bearings)', detail: 'Masses m₁ and m₂ measured on a digital balance (e.g. ±0.01 g)' },
      { name: 'Digital video camera & tripod', detail: 'Mounted directly above tabletop (bird’s-eye view) at known frame rate (e.g. 30–120 fps)' },
      { name: 'Two metre rulers & set square', detail: 'Placed perpendicular (90°) on the table for x–y scale calibration' },
      { name: 'Vernier calipers', detail: 'Resolution 0.1 mm to check sphere diameters if tracking edges vs centres' },
      { name: 'Video tracking software (e.g. Tracker)', detail: 'Steps frame-by-frame to extract (x, y) coordinates and Δt = 1/fps' }
    ],
    method: [
      {
        instruction: 'Measure masses m₁ and m₂ of the two spheres using a mass balance and check the table is horizontal with a spirit level.',
        examReason: 'Ensures gravitational component does not accelerate spheres across the table.'
      },
      {
        instruction: 'Place two metre rulers at 90° to each other using a set square in the plane of the table.',
        examReason: 'Provides orthogonal x and y axes and a known length scale inside the video frame.'
      },
      {
        instruction: 'Mount the video camera vertically overhead on a tripod and start recording.',
        examReason: 'Bird’s-eye view perpendicular to the table eliminates parallax error in 2D tracking.'
      },
      {
        instruction: 'Roll sphere 1 towards stationary sphere 2 at an off-centre angle and stop recording after both come to rest or leave frame.',
        examReason: 'Produces an oblique 2D collision with clear pre- and post-collision straight tracks.'
      },
      {
        instruction: 'Import into tracking software, calibrate scale and 90° axes, and step frame-by-frame to compute vx = Δx/Δt and vy = Δy/Δt immediately before and after impact.',
        examReason: 'Sampling just before/after collision minimises the slowing effect of rolling friction.'
      }
    ],
    theory: {
      mainEquation: 'v = √(vx² + vy²),   tan θ = vy / vx',
      linearisedForm: 'x: m₁ux₁ + m₂ux₂ = m₁vx₁ + m₂vx₂   |   y: m₁uy₁ + m₂uy₂ = m₁vy₁ + m₂vy₂',
      graphAxes: 'Vector momentum diagram (p_initial = p₁ + p₂) or frame-by-frame x(t), y(t) plots',
      gradientMeaning: 'Gradient of x vs t gives vx; gradient of y vs t gives vy (constant between impact and friction slowing)',
      interceptMeaning: 'Initial position coordinates at t = 0',
      keyNotes: [
        'Kinetic energy test: compare ½m₁u₁² + ½m₂u₂² with ½m₁v₁² + ½m₂v₂² to determine if the collision is elastic or inelastic.',
        'Friction cannot be compensated by tilting in 2D because spheres move in different directions after impact.'
      ]
    },
    tipsAndImprovements: [
      'Use a high frame-rate camera (e.g. 60–240 fps) to reduce motion blur and percentage uncertainty in Δt.',
      'Measure velocities using frames immediately before and immediately after collision because rolling friction continuously slows spheres.',
      'Ensure camera lens is directly above the collision zone to minimise perspective/parallax error.',
      'Uncertainty in velocity is estimated from half the range of repeat velocity determinations across adjacent frame intervals.'
    ],
    safetyPrecautions: [
      'Low-energy tabletop collisions have minimal hazard; place a tray or rim around the table edge so steel spheres do not fall onto the floor as a trip hazard.'
    ],
    quickCheck: [
      {
        id: 'cp10-q1',
        marks: 3,
        prompt: 'Explain why the runway/table cannot be tilted to compensate for friction in Core Practical 10, and how the effect of friction is minimised instead.',
        markScheme: [
          { code: 'MP1', point: 'After collision the spheres travel in different 2D directions, so tilting only compensates friction along one direction (and accelerates spheres sideways).' },
          { code: 'MP2', point: 'Minimise friction by using smooth steel spheres on a hard flat surface.' },
          { code: 'MP3', point: 'Measure speeds immediately before and immediately after the collision so friction acts over minimal distance/time.' }
        ],
        trap: 'Do not suggest "repeat and average" to fix friction — friction is a systematic slowing effect, not a random error.'
      },
      {
        id: 'cp10-q2',
        marks: 3,
        prompt: 'State why perpendicular metre rulers and a bird’s-eye camera position are used when setting up the ICT analysis.',
        markScheme: [
          { code: 'MP1', point: 'Metre rulers calibrate pixel distance into real metres in both x and y directions.' },
          { code: 'MP2', point: 'Set square ensures x and y axes are perpendicular (90°) for valid vector resolution.' },
          { code: 'MP3', point: 'Overhead bird’s-eye view avoids parallax/perspective distortion across the table.' }
        ],
        trap: 'Remember to mention calibrating distance AND perpendicular axes.'
      }
    ]
  },
  {
    id: 'cp11',
    number: 11,
    code: 'CP 11',
    title: 'Display & Analyse Potential Difference Across a Capacitor Charging and Discharging',
    shortTitle: 'Capacitor Charge & Discharge',
    unitRef: 'Unit 4 — 4.4 Electric & Magnetic Fields',
    specNumber: 'Spec #103',
    summary:
      'Measure exponential discharge V = V₀e⁻ᵗ/ᴿᶜ with a stopwatch/multimeter (100 µF, 470 kΩ) to find time constant τ = RC and C, and analyse fast RC traces (5 µF, 470 Ω–2.2 kΩ) on an oscilloscope with a 50 Hz square wave.',
    variables: {
      independent: 'Time t (method A) or series resistance R (method B: 470 Ω, 1.2 kΩ, 2.2 kΩ)',
      dependent: 'Potential difference V across capacitor (or across resistor on oscilloscope)',
      controlled: [
        'Supply e.m.f. V₀ (kept below capacitor voltage rating)',
        'Capacitance C and resistance R during a discharge run',
        'Oscilloscope Y-gain (V/div) and time-base (ms/div) settings when comparing traces'
      ]
    },
    apparatus: [
      { name: 'Capacitors (100 µF electrolytic & 5 µF non-electrolytic)', detail: 'Check polarity on electrolytic capacitors (+ to +) and max voltage rating' },
      { name: 'Resistors (470 kΩ for manual timing; 470 Ω, 1.2 kΩ, 2.2 kΩ for oscilloscope)', detail: 'Exact R measured with digital multimeter (ohmmeter)' },
      { name: 'Two-way switch & d.c. power supply', detail: 'Position 1 charges C to V₀; Position 2 discharges C through R' },
      { name: 'Digital voltmeter / multimeter & lap stop clock', detail: 'High-resistance voltmeter avoids drawing significant current; lap timer records t at every 0.5 V drop' },
      { name: 'Oscilloscope & 50 Hz 3 V square-wave signal generator', detail: 'For fast charging/discharging cycles without manual timing' }
    ],
    method: [
      {
        instruction: 'Measure resistor R with a multimeter and verify battery/supply e.m.f. V₀. Connect 100 µF capacitor and 470 kΩ resistor with a two-way switch.',
        examReason: 'Large RC (≈ 47 s) slows discharge enough for accurate manual lap-timing.'
      },
      {
        instruction: 'Flip switch to charge position, record steady V₀, then flip to discharge position and immediately start the stop clock.',
        examReason: 'Ensures capacitor starts fully charged to V₀ at t = 0.'
      },
      {
        instruction: 'Use the lap function to record elapsed time every 0.5 V drop until V approaches 0 V.',
        examReason: 'Lap function prevents stopping/resetting the clock and records paired (t, V) values cleanly.'
      },
      {
        instruction: 'For fast RC analysis: set signal generator to 50 Hz, 3 V square wave; adjust oscilloscope Y-gain and time-base until clear, then leave settings fixed.',
        examReason: 'Keeping oscilloscope scales fixed lets you directly compare decay steepness across different R values.'
      },
      {
        instruction: 'Connect 5 µF capacitor and 1.2 kΩ resistor in series, place oscilloscope across the resistor, sketch trace; repeat with 470 Ω and 2.2 kΩ.',
        examReason: 'Lower R gives smaller time constant RC and faster exponential decay on the screen.'
      }
    ],
    theory: {
      mainEquation: 'V = V₀ e⁻ᵗ/ᴿᶜ   and   τ = RC',
      linearisedForm: 'ln V = −(1 / RC) t + ln V₀',
      graphAxes: 'Plot ln(V / V) on y-axis against t / s on x-axis',
      gradientMeaning: 'Gradient = −1 / RC   ⇒   C = −1 / (R · gradient)',
      interceptMeaning: 'y-intercept = ln(V₀ / V)   ⇒   V₀ = e^(intercept)',
      keyNotes: [
        'Time constant τ = RC is the time for V (or Q or I) to fall to 1/e ≈ 36.8% of V₀ (e.g. from V₀ to 0.37 V₀).',
        'On an oscilloscope: Time-base ON plots V vs t (DC = horizontal line; AC = sinusoidal/square wave). Time-base OFF compresses x to 0 (DC = dot at height V; AC = vertical line of peak-to-peak height).',
        'Frequency f = 1 / T where T = (horizontal divisions per cycle) × (time-base setting).'
      ]
    },
    tipsAndImprovements: [
      'Use a data logger / voltage sensor instead of a manual stopwatch when RC is small (< 15 s) to remove human reaction-time error.',
      'Use a high-impedance digital voltmeter so negligible current leaks through the meter instead of R.',
      'If measuring electrolytic capacitor polarity, ensure positive terminal connects to positive supply.'
    ],
    safetyPrecautions: [
      'Never exceed the working voltage rating printed on the capacitor (electrolytic capacitors can burst/overheat if over-volted or reversed in polarity).',
      'Disconnect the power supply when not taking measurements to avoid component overheating.'
    ],
    quickCheck: [
      {
        id: 'cp11-q1',
        marks: 4,
        prompt: 'Explain how a student should use their discharge readings to determine an accurate value for capacitance C using a straight-line graph.',
        markScheme: [
          { code: 'MP1', point: 'Take natural logs of V = V₀e⁻ᵗ/ᴿᶜ to get ln V = −t/(RC) + ln V₀.' },
          { code: 'MP2', point: 'Plot ln(V) on the y-axis against t on the x-axis and draw a line of best fit.' },
          { code: 'MP3', point: 'Measure the gradient using a large triangle; gradient = −1/(RC).' },
          { code: 'MP4', point: 'Calculate C = −1 / (R × gradient), using the multimeter-measured resistance R.' }
        ],
        trap: 'Reading a single τ = t(0.37 V₀) from the curved V–t graph uses only one point and is less reliable than a linearised ln V vs t gradient.'
      },
      {
        id: 'cp11-q2',
        marks: 2,
        prompt: 'An oscilloscope displays a 50 Hz signal with one full cycle spanning 4.0 divisions and peak-to-peak height 6.0 divisions at Y-gain 1.0 V/div. Calculate the time-base setting and amplitude.',
        markScheme: [
          { code: 'MP1', point: 'T = 1/f = 1/50 = 0.020 s = 20 ms; time-base = 20 ms / 4.0 div = 5.0 ms/div.' },
          { code: 'MP2', point: 'Amplitude = ½ × 6.0 div × 1.0 V/div = 3.0 V.' }
        ],
        trap: 'Confusing peak-to-peak height (6.0 V) with amplitude (3.0 V).'
      }
    ]
  },
  {
    id: 'cp12',
    number: 12,
    code: 'CP 12',
    title: 'Calibrate a Thermistor in a Potential Divider Circuit as a Thermostat',
    shortTitle: 'Thermistor Thermostat Calibration',
    unitRef: 'Unit 5 — 5.3 Thermodynamics',
    specNumber: 'Spec #126',
    summary:
      'Measure thermistor resistance R across 0–100 °C to plot a calibration curve, read off R at the target switch-on temperature, and select fixed resistor R₂ in a potential divider to achieve the trigger Vout.',
    variables: {
      independent: 'Water temperature θ (°C)',
      dependent: 'Thermistor resistance R_th (Ω) and divider output p.d. Vout (V)',
      controlled: [
        'Supply input voltage Vin across the potential divider',
        'Fixed/variable resistor value R₂ once calibrated for the target switch-on temperature',
        'Thorough stirring and thermal equilibrium before reading thermometer and ohmmeter'
      ]
    },
    apparatus: [
      { name: 'NTC thermistor (waterproofed/sealed leads)', detail: 'Resistance drops non-linearly as temperature rises' },
      { name: 'Digital ohmmeter / multimeter', detail: 'Connected directly across thermistor during calibration (isolated from power supply!)' },
      { name: 'Alcohol / digital thermometer', detail: 'Resolution typically 0.5 °C or 1 °C (digital 0.1 °C); bulb placed adjacent to thermistor' },
      { name: 'Beaker, kettle (boiling water), crushed ice, stirrer', detail: 'Covers wide calibration range ~0 °C to ~95 °C' },
      { name: 'Variable resistor & d.c. power supply + voltmeter', detail: 'Forms potential divider circuit after calibration' }
    ],
    method: [
      {
        instruction: 'Submerge the sealed thermistor and thermometer bulb close together in a beaker of hot water from a kettle (keep bare leads dry).',
        examReason: 'Ensures thermometer measures the exact temperature of the thermistor.'
      },
      {
        instruction: 'Connect an ohmmeter across the thermistor only (no power supply connected) and record initial θ and R.',
        examReason: 'Ohmmeters must never be connected to a live powered circuit.'
      },
      {
        instruction: 'Add small quantities of ice, stir thoroughly, wait for readings to stabilise, and record paired (θ, R) down below room temperature.',
        examReason: 'Stirring prevents temperature gradients/layering in the water; waiting allows thermal equilibrium.'
      },
      {
        instruction: 'Plot a smooth calibration curve of Resistance R (y-axis) against Temperature θ (x-axis).',
        examReason: 'NTC thermistor resistance varies non-linearly with temperature, so a smooth curve is required.'
      },
      {
        instruction: 'Read R_th at the desired switch-on temperature, calculate required R₂ from Vout = Vin · R₁/(R₁ + R₂), set the variable resistor, and verify Vout in water at that temperature.',
        examReason: 'Confirms the potential divider triggers at the exact calibrated temperature.'
      }
    ],
    theory: {
      mainEquation: 'Vout = Vin × [ R_out / (R_th + R₂) ]',
      linearisedForm: 'If Vout is taken across R₂: Vout rises when θ rises (because R_th drops). If across R_th: Vout falls when θ rises.',
      graphAxes: 'Calibration curve: Resistance R / Ω (y-axis) vs Temperature θ / °C (x-axis)',
      gradientMeaning: 'Negative gradient (dR/dθ < 0) — steepest at lower temperatures where sensitivity is highest',
      interceptMeaning: 'Resistance at 0 °C (R₀)',
      keyNotes: [
        'For a thermostat that switches a heater ON when cold, take Vout across the thermistor (Vout increases as θ drops).',
        'For a cooling fan that switches ON when hot, take Vout across the fixed resistor R₂ (Vout increases as R_th drops).'
      ]
    },
    tipsAndImprovements: [
      'Stir continuously and place the thermometer bulb right next to the thermistor.',
      'Wait for the ohmmeter reading to stabilise at each temperature (thermal lag across thermistor casing).',
      'Use a water bath or ice-salt mix to extend calibration accurately near/below 0 °C.',
      'Keep electrical current low during testing to prevent self-heating (Joule heating I²R) of the thermistor.'
    ],
    safetyPrecautions: [
      'Take care when pouring boiling water; use heat-resistant mats and avoid touching the hot beaker.',
      'Keep electrical connections and power supplies away from water; mop up spillages immediately.'
    ],
    quickCheck: [
      {
        id: 'cp12-q1',
        marks: 3,
        prompt: 'Explain two precautions taken during cooling to ensure the thermistor resistance measurement accurately corresponds to the recorded temperature.',
        markScheme: [
          { code: 'MP1', point: 'Stir the water continuously to maintain uniform temperature throughout the beaker (avoid convection layers).' },
          { code: 'MP2', point: 'Keep the thermometer bulb directly beside the thermistor and wait until both readings stabilise before recording (thermal equilibrium).' }
        ],
        trap: 'Saying "use a digital thermometer" alone does not address thermal lag or non-uniform water temperature.'
      },
      {
        id: 'cp12-q2',
        marks: 3,
        prompt: 'At 45 °C the thermistor has resistance 1.8 kΩ. It is placed in series with a fixed resistor R₂ across a 6.0 V supply, with Vout = 4.0 V taken across R₂. Calculate R₂.',
        markScheme: [
          { code: 'MP1', point: 'V_th = 6.0 − 4.0 = 2.0 V.' },
          { code: 'MP2', point: 'Ratio R₂ / 1.8 kΩ = 4.0 / 2.0 = 2.0 (or use Vout = Vin · R₂/(R_th + R₂)).' },
          { code: 'MP3', point: 'R₂ = 3.6 kΩ (3600 Ω).' }
        ],
        trap: 'Mixing up which resistor Vout is measured across flips R₂ to 0.90 kΩ.'
      }
    ]
  },
  {
    id: 'cp13',
    number: 13,
    code: 'CP 13',
    title: 'Determine the Specific Latent Heat of a Phase Change (Ice to Water)',
    shortTitle: 'Specific Latent Heat of Ice',
    unitRef: 'Unit 5 — 5.3 Thermodynamics',
    specNumber: 'Spec #127',
    summary:
      'Use crushed dry ice at 0 °C in warm water inside a tared beaker, stirring until melted to find the lowest temperature θ₂ and applying energy conservation mc(θ₁ − θ₂) = ML + Mc(θ₂ − 0).',
    variables: {
      independent: 'Mass of 0 °C crushed ice added M',
      dependent: 'Final lowest equilibrium temperature θ₂ of the water-ice mixture',
      controlled: [
        'Initial ice temperature fixed at 0 °C (melting crushed ice drained in a funnel)',
        'Mass of initial water m and initial temperature θ₁',
        'Removing thermometer and stirring rod before weighing final mass M'
      ]
    },
    apparatus: [
      { name: '250 cm³ beaker (or insulated calorimeter)', detail: 'Insulating/lagging reduces thermal energy exchange with surroundings' },
      { name: 'Crushed ice in funnel over plastic container', detail: 'Ensures ice is at exactly 0 °C and surface meltwater drains away beforehand' },
      { name: 'Digital top-pan balance', detail: 'Resolution 0.1 g or 0.01 g; tared (zeroed) cleanly at each stage' },
      { name: 'Thermometer & stirring rod', detail: 'Measures θ₁ and minimum mixture temperature θ₂ (must be removed before final weighing)' }
    ],
    method: [
      {
        instruction: 'Place crushed ice in a funnel over a drip container until it begins melting.',
        examReason: 'Confirms ice is at 0 °C (not below 0 °C from the freezer) and drains off excess water.'
      },
      {
        instruction: 'Place empty beaker on balance and press Tare/Zero. Pour ~100 cm³ warm water and record mass m.',
        examReason: 'Directly isolates mass of water m without beaker mass error.'
      },
      {
        instruction: 'Re-zero (tare) the balance with beaker + water on it. Measure initial water temperature θ₁.',
        examReason: 'Allows direct measurement of added ice mass M at the end.'
      },
      {
        instruction: 'Add ~20 g of dry 0 °C crushed ice (blotted briefly if needed), stir gently until all ice just melts, and record the lowest temperature θ₂.',
        examReason: 'Crushed ice melts quickly, reducing heat gain from room air; lowest temperature marks exact point all ice has melted.'
      },
      {
        instruction: 'Remove the thermometer and stirring rod, then read the balance to record exact ice mass M.',
        examReason: 'Leaving the rod/thermometer in adds spurious mass to M.'
      }
    ],
    theory: {
      mainEquation: 'mc(θ₁ − θ₂) = ML + Mc(θ₂ − 0)',
      linearisedForm: 'L = [ mc(θ₁ − θ₂) − Mcθ₂ ] / M',
      graphAxes: 'Energy transferred mc(θ₁ − θ₂) − Mcθ₂ vs mass of ice M (if varying M)',
      gradientMeaning: 'Gradient = specific latent heat L (accepted value ≈ 336 J g⁻¹ = 3.36 × 10⁵ J kg⁻¹)',
      interceptMeaning: 'Heat lost/gained by beaker or surroundings if non-zero',
      keyNotes: [
        'Use c = 4.2 J g⁻¹ °C⁻¹ and keep all masses in grams so L comes out directly in J g⁻¹ (or convert to kg for J kg⁻¹).',
        'Do NOT forget the second term Mc(θ₂ − 0): the melted ice warms from 0 °C up to θ₂!'
      ]
    },
    tipsAndImprovements: [
      'Insulate the beaker with a polystyrene sleeve and lid to reduce thermal energy transfer with the room.',
      'Choose initial water temperature θ₁ above room temperature by roughly the same amount θ₂ finishes below room temperature (half-way compensation) so net heat loss balances net heat gain.',
      'Blot crushed ice lightly with tissue paper before adding so unmelted surface water does not inflate M and make measured L too small.',
      'Crush ice finely so it melts quickly before significant heat enters from the surroundings.'
    ],
    safetyPrecautions: [
      'Keep water away from the electronic mass balance; wipe any spillages immediately and disconnect power if needed.'
    ],
    quickCheck: [
      {
        id: 'cp13-q1',
        marks: 3,
        prompt: 'Explain why wet ice (un-drained meltwater clinging to the crushed ice) causes a systematic error in the calculated value of L, and state whether L will be too high or too low.',
        markScheme: [
          { code: 'MP1', point: 'Measured mass M includes liquid water already at 0 °C that does not absorb latent heat.' },
          { code: 'MP2', point: 'Temperature drop (θ₁ − θ₂) is smaller than expected for the recorded M.' },
          { code: 'MP3', point: 'Calculated L = [mc(θ₁ − θ₂) − Mcθ₂]/M will be lower than the true value.' }
        ],
        trap: 'Remember to state the direction (L is too LOW) as well as the physical reason.'
      },
      {
        id: 'cp13-q2',
        marks: 2,
        prompt: 'State why the ice is left in a funnel at room temperature until it begins to drip before adding it to the warm water.',
        markScheme: [
          { code: 'MP1', point: 'To ensure the ice has warmed up to 0 °C (otherwise extra heat energy is needed to warm ice from below 0 °C).' },
          { code: 'MP2', point: 'And to allow meltwater to drain away so only solid ice is added.' }
        ],
        trap: 'Freezer ice is often at −18 °C; assuming it is 0 °C without letting it melt is a classic systematic error.'
      }
    ]
  },
  {
    id: 'cp14',
    number: 14,
    code: 'CP 14',
    title: 'Investigate the Relationship Between Pressure and Volume of a Gas at Fixed Temperature',
    shortTitle: 'Boyle’s Law (Pressure & Volume)',
    unitRef: 'Unit 5 — 5.3 Thermodynamics',
    specNumber: 'Spec #131',
    summary:
      'Trap 5 cm³ of air in an inverted clamped syringe, hang 100 g–1000 g masses from the plunger to expand the air, calculate P_gas = P_atm − mg/A, and verify Boyle’s Law via 1/V vs P or lg P vs lg V.',
    variables: {
      independent: 'Applied downward force mg (via hanging masses 0–1000 g), changing air pressure P_gas',
      dependent: 'Trapped air volume V read from syringe graduations (cm³)',
      controlled: [
        'Temperature of the trapped air (wait after each mass addition so gas returns to room temperature)',
        'Mass/number of moles N of trapped air (tightly sealed tubing + pinch clip)',
        'Atmospheric pressure P_atm (assumed constant at 101 kPa during the short experiment)'
      ]
    },
    apparatus: [
      { name: 'Plastic syringe (e.g. 10 cm³ or 20 cm³) with airtight tubing & pinch clip', detail: 'Pinch clip clamped as close to the nozzle as possible to minimise dead volume' },
      { name: 'Vernier calipers', detail: 'Resolution 0.1 mm to measure internal diameter d of the syringe barrel' },
      { name: 'Slotted 100 g masses (up to 1000 g) & mass hanger', detail: 'Suspended from plunger loop via string' },
      { name: 'Clamp stand with G-clamp or counterweight', detail: 'Holds syringe vertically pointing downward; weighted/clamped for stability' }
    ],
    method: [
      {
        instruction: 'Remove plunger and measure internal diameter d of the syringe barrel in two perpendicular directions with vernier calipers; calculate A = πd²/4.',
        examReason: 'Accurate area A (in m²) is required to convert hanging weight mg into pressure change F/A.'
      },
      {
        instruction: 'Reinsert plunger, draw in 5.0 cm³ of air, fit tight tubing on nozzle and clamp pinch clip right next to the nozzle.',
        examReason: 'Placing the pinch clip close to the nozzle minimises untracked "dead space" air volume inside the tubing.'
      },
      {
        instruction: 'Clamp syringe vertically with plunger pointing down; tie string loop to plunger and attach 100 g hanger.',
        examReason: 'Downward pull expands the trapped air so P_gas drops below atmospheric pressure.'
      },
      {
        instruction: 'Wait briefly for temperature to equilibrate, read volume V at eye level, then add 100 g masses up to 1000 g, repeating twice more.',
        examReason: 'Expansion cools the gas slightly; waiting maintains constant temperature T (isothermal condition).'
      }
    ],
    theory: {
      mainEquation: 'P_gas = P_atm − (mg / A)   and   P_gas V = constant (at fixed T, N)',
      linearisedForm: '1/V = (1 / k) · P_gas   OR   lg(P_gas) = −1 · lg(V) + lg(k)',
      graphAxes: 'Plot 1/V (cm⁻³) against P_gas (kPa) — OR plot lg(P) against lg(V) per Spec 6.1',
      gradientMeaning: 'On 1/V vs P: gradient = 1/(NkT). On lg P vs lg V: gradient = −1 (proves P ∝ V⁻¹)',
      interceptMeaning: '1/V vs P should pass through (0, 0); non-zero x-intercept indicates dead volume or plunger friction',
      keyNotes: [
        'Use A in m² (convert mm² × 10⁻⁶) so P = F/A is in Pa, matching P_atm = 101 000 Pa.'
      ]
    },
    studyNoteCorrection: {
      title: 'Study Note Check — Sign of Atmospheric Pressure Subtraction',
      detail:
        'Because hanging masses pull the plunger DOWNWARD to expand the gas, atmospheric air outside pushes UP on the plunger while trapped gas + hanging weight push DOWN: P_atm·A = P_gas·A + mg ⇒ P_gas = P_atm − mg/A. Be careful with PMT’s wording "subtract atmospheric pressure from your calculated values", which would yield negative pressures unless you take magnitudes: always write P_gas = P_atm − F/A.'
    },
    tipsAndImprovements: [
      'Lubricate the rubber plunger seal lightly with silicone grease/oil to minimise static friction between plunger and barrel.',
      'Allow 30–60 s after changing mass before reading V so the gas returns to room temperature.',
      'Read the syringe scale at eye level to avoid parallax error, and check the mass of the plunger itself if significant.',
      'Place pinch clip as close to the nozzle as possible to reduce dead-volume systematic error.'
    ],
    safetyPrecautions: [
      'Clamp the stand to the bench with a G-clamp (or place a counterweight on its base) so hanging 1 kg does not topple the stand.',
      'Keep feet clear of hanging 100 g masses.'
    ],
    quickCheck: [
      {
        id: 'cp14-q1',
        marks: 3,
        prompt: 'Explain how a student can use a log-log graph to verify the relationship pVⁿ = constant and confirm Boyle’s Law.',
        markScheme: [
          { code: 'MP1', point: 'Take logs: lg p = −n lg V + lg k (or ln p = −n ln V + ln k).' },
          { code: 'MP2', point: 'Plot lg p against lg V and verify a straight line is obtained.' },
          { code: 'MP3', point: 'Measure the gradient using a large triangle; gradient ≈ −1 confirms n = 1 (p ∝ 1/V).' }
        ],
        trap: 'Spec 6.1 explicitly highlights plotting lg P vs lg V for Boyle’s Law — remember the negative sign on gradient (−1).'
      },
      {
        id: 'cp14-q2',
        marks: 2,
        prompt: 'A student notices their graph of 1/V against P does not pass through the origin. Give two physical causes.',
        markScheme: [
          { code: 'MP1', point: 'Dead volume of air trapped in the nozzle/tubing before the pinch clip adds a constant offset to V.' },
          { code: 'MP2', point: 'Friction between the syringe plunger and barrel (or uncounted weight of the plunger itself) creates a systematic offset in P.' }
        ],
        trap: 'Always link non-zero intercepts to specific physical systematic errors, never "random errors".'
      }
    ]
  },
  {
    id: 'cp15',
    number: 15,
    code: 'CP 15',
    title: 'Investigate the Absorption of Gamma Radiation by Lead',
    shortTitle: 'Gamma Absorption by Lead',
    unitRef: 'Unit 5 — 5.4 Nuclear Decay',
    specNumber: 'Spec #140',
    summary:
      'Measure background count rate first, record 5-minute counts through measured thicknesses x of lead sheets placed between a gamma source and GM tube, and plot ln C vs x to find linear absorption coefficient μ and half-thickness.',
    variables: {
      independent: 'Total thickness x of lead absorber sheets (mm or m)',
      dependent: 'Background-corrected gamma count rate C = (total count / time) − C_bg',
      controlled: [
        'Fixed separation (~15 cm) and alignment between gamma source and GM tube',
        'Counting duration (e.g. 5 minutes per reading to reduce random percentage fluctuation)',
        'Room background radiation measured before source enters room'
      ]
    },
    apparatus: [
      { name: 'Sealed gamma source (e.g. Co-60 or Cs-137)', detail: 'Stored in lead-lined pot when not in use; handled strictly with long tongs' },
      { name: 'Geiger-Müller (GM) tube & digital counter + stop clock', detail: 'Measures counts over fixed 5 min intervals' },
      { name: 'Lead absorber sheets (uniform thickness)', detail: 'Thickness of each sheet measured at multiple points with vernier calipers (0.1 mm) or micrometer (0.01 mm)' },
      { name: 'Clamp stands & long-handled tongs', detail: 'Fixes source–GM separation (~15 cm) and maximises operator distance' }
    ],
    method: [
      {
        instruction: 'Before bringing the gamma source into the room, clamp the GM tube and record the background count over 5 minutes; calculate background count rate C_bg.',
        examReason: 'Long count reduces random Poisson fluctuation (√N / N) and ensures no stray source bias.'
      },
      {
        instruction: 'Measure the thickness of each lead sheet at several places with vernier calipers (or micrometer) and calculate mean sheet thickness.',
        examReason: 'Checks uniformity and improves precision of total thickness x.'
      },
      {
        instruction: 'Bring in the source using long-handled tongs and clamp it ~15 cm from the GM tube window. Record 5-minute count with x = 0.',
        examReason: 'Inverse-square distance must stay completely fixed across all trials.'
      },
      {
        instruction: 'Insert 1, 2, 3... lead sheets between source and tube, recording a 5-minute count for each until corrected count approaches background.',
        examReason: 'Subtract C_bg from every count rate to obtain true gamma count rate C.'
      }
    ],
    theory: {
      mainEquation: 'C = C₀ e⁻ᵘˣ',
      linearisedForm: 'ln C = −μx + ln C₀',
      graphAxes: 'Plot ln(C / s⁻¹) on y-axis against lead thickness x / mm (or m) on x-axis',
      gradientMeaning: 'Gradient = −μ (linear absorption coefficient, units mm⁻¹ or m⁻¹). Half-thickness x₁/₂ = ln(2) / μ = ln(2) / (−gradient)',
      interceptMeaning: 'y-intercept = ln C₀ (initial corrected count rate with no absorber)',
      keyNotes: [
        'Because radioactive decay is random and spontaneous, the fractional uncertainty in N counts is roughly √N / N, so counting for 5 minutes (large N) makes readings much more reliable.'
      ]
    },
    tipsAndImprovements: [
      'Always subtract the background count rate from every measured count rate BEFORE taking ln C.',
      'Measure each lead sheet with a micrometer (0.01 mm) rather than a ruler to keep thickness % uncertainty low.',
      'Repeat counts for each thickness (or count for longer when count rate drops low) because random fluctuations become larger relative to small N.'
    ],
    safetyPrecautions: [
      'Display radiation hazard warning signs; teacher/technician must supervise.',
      'Never touch the source directly — use long-handled tongs at arm’s length to maximise distance (inverse-square law).',
      'Return source to its lead-lined storage box immediately after use to minimise exposure time.'
    ],
    quickCheck: [
      {
        id: 'cp15-q1',
        marks: 3,
        prompt: 'Explain why counts are measured over 5-minute intervals rather than 10 seconds, and why background count is measured before the source enters the room.',
        markScheme: [
          { code: 'MP1', point: 'Radioactive decay is random, so a longer count (larger N) reduces the percentage random uncertainty / fluctuation.' },
          { code: 'MP2', point: 'Background radiation must be subtracted from each reading to obtain the count rate due to the gamma source alone.' },
          { code: 'MP3', point: 'Measuring before the source enters ensures the source does not artificially inflate the background reading.' }
        ],
        trap: 'Do not say "makes radiation less random" — decay is always random; longer time reduces the *percentage effect* of random variation.'
      },
      {
        id: 'cp15-q2',
        marks: 2,
        prompt: 'A student plots ln C against x (in mm) and finds a gradient of −0.058 mm⁻¹. Calculate the half-thickness of lead.',
        markScheme: [
          { code: 'MP1', point: 'μ = −gradient = 0.058 mm⁻¹.' },
          { code: 'MP2', point: 'x₁/₂ = ln(2) / μ = 0.693 / 0.058 = 11.9 mm (≈ 12 mm).' }
        ],
        trap: 'Remember half-thickness must be positive: x₁/₂ = ln(2) / (−gradient).'
      }
    ]
  },
  {
    id: 'cp16',
    number: 16,
    code: 'CP 16',
    title: 'Determine the Value of an Unknown Mass Using Resonant Frequencies of Oscillation',
    shortTitle: 'Unknown Mass via SHM Resonance',
    unitRef: 'Unit 5 — 5.5 Oscillations',
    specNumber: 'Spec #145 (CP 16)',
    summary:
      'Time 10 vertical oscillations of a spring carrying known masses m, plot a calibration line of T² against m using T² = (4π²/k)m, and interpolate the unknown mass from its measured T².',
    variables: {
      independent: 'Total oscillating mass m (hanger + slotted masses)',
      dependent: 'Time period T = (time for 10 oscillations) / 10, squared to T²',
      controlled: [
        'Same spring (spring constant k must remain constant — check no plastic deformation)',
        'Small vertical oscillation amplitude (avoid horizontal swinging or bouncing)',
        'Equilibrium fiducial marker position (splint) and timing across centre of oscillation'
      ]
    },
    apparatus: [
      { name: 'Helical spring & clamp stand with G-clamp', detail: 'G-clamp secures stand to bench to prevent tipping' },
      { name: 'Slotted masses, mass hanger & unknown mass', detail: 'Known masses verified on a balance (0.1 g or 1 g resolution)' },
      { name: 'Two optical pins / splints', detail: 'One placed at equilibrium position (fiducial marker); second marks fixed release extension' },
      { name: 'Digital stopwatch', detail: 'Resolution 0.01 s; times 10 complete oscillations × 3 repeats' }
    ],
    method: [
      {
        instruction: 'Clamp stand securely to the bench with a G-clamp and suspend the spring and mass hanger.',
        examReason: 'Prevents stand oscillation/tipping which would alter effective k and add safety risk.'
      },
      {
        instruction: 'Attach a fiducial splint pointing at the equilibrium position of the mass hanger.',
        examReason: 'Mass moves fastest at equilibrium, giving the sharpest visual timing cue and reducing reaction-time uncertainty.'
      },
      {
        instruction: 'Pull mass down a small fixed distance (marked by a lower splint), release cleanly, and time 10 complete oscillations. Repeat 3 times and find mean T.',
        examReason: 'Timing 10 oscillations divides human reaction time (~0.2 s) by 10; 3 repeats reduce random error.'
      },
      {
        instruction: 'Repeat for at least 5–6 known masses m, then remove all masses and check spring returns to original length.',
        examReason: 'Verifies the spring obeyed Hooke’s law without plastic deformation.'
      },
      {
        instruction: 'Time 10 oscillations for the unknown mass (3 repeats), calculate T², and read its mass from the T² vs m calibration graph.',
        examReason: 'Interpolation between plotted points avoids invalid extrapolation.'
      }
    ],
    theory: {
      mainEquation: 'T = 2π √(m / k)',
      linearisedForm: 'T² = (4π² / k) · m   (plus small intercept due to effective mass of spring)',
      graphAxes: 'Plot T² (y-axis, s²) against m (x-axis, kg or g)',
      gradientMeaning: 'Gradient = 4π² / k   ⇒   k = 4π² / gradient',
      interceptMeaning: 'Ideal y-intercept = 0; slight positive intercept corresponds to ~⅓ of the spring’s own mass oscillating',
      keyNotes: [
        'Only estimate an unknown mass that lies INSIDE the plotted range of known masses (interpolation); outside the range requires extrapolation and may be invalid if the spring nears its elastic limit.'
      ]
    },
    studyNoteCorrection: {
      title: 'Study Note Check — PMT PDF Formula Typo Corrected',
      detail:
        'The PMT CP 16 PDF accidentally printed "t² = m(k/4π²)" and called k/4π² the gradient. By squaring T = 2π√(m/k), the true equation is T² = (4π²/k) · m, so the gradient of T² against m is 4π²/k (NOT k/4π²). Always write T² = (4π²/k)m in your exam!'
    },
    tipsAndImprovements: [
      'Start counting "3, 2, 1, 0, 1, 2..." as the mass passes the equilibrium fiducial marker in the SAME direction.',
      'Use a motion sensor / light gate connected to a data logger to eliminate stopwatch reaction-time error.',
      'Check that the spring returns to its original length after removing all masses — if not, it suffered plastic deformation.',
      'Keep oscillation amplitude small so the spring stays taut throughout the cycle.'
    ],
    safetyPrecautions: [
      'Wear safety goggles in case the spring snaps or unhooks.',
      'G-clamp the stand to the bench and avoid standing under hanging masses.'
    ],
    quickCheck: [
      {
        id: 'cp16-q1',
        marks: 3,
        prompt: 'Explain two experimental techniques used in Core Practical 16 to reduce the percentage uncertainty in the time period T.',
        markScheme: [
          { code: 'MP1', point: 'Time 10 (or 20) complete oscillations and divide by 10 so human reaction-time uncertainty is shared over 10 periods.' },
          { code: 'MP2', point: 'Place a fiducial marker at the equilibrium position where speed is maximum, reducing uncertainty in judging the exact instant of passage.' },
          { code: 'MP3', point: 'Take 3 repeat readings at each mass and calculate a mean to reduce random error.' }
        ],
        trap: 'Using a stopwatch with "0.01 s resolution" does NOT remove human reaction time (~0.2 s) — state multi-oscillation timing and fiducial marker!'
      },
      {
        id: 'cp16-q2',
        marks: 2,
        prompt: 'A student’s unknown mass produces a T² value higher than the maximum plotted point on their T² vs m graph. Why should they NOT read the mass off by extending the line?',
        markScheme: [
          { code: 'MP1', point: 'Extending beyond plotted points is extrapolation, which assumes the relationship stays linear.' },
          { code: 'MP2', point: 'At larger loads the spring may exceed its limit of proportionality / undergo plastic deformation, making the reading invalid.' }
        ],
        trap: 'Always use the exact term "extrapolation" and explain the physical risk (limit of proportionality / plastic deformation).'
      }
    ]
  }
];
