export interface CommandWordItem {
  word: string;
  officialDefinition: string;
  unit6Strategy: string;
}

export interface RepeatedQuestionItem {
  id: string;
  category: 'Planning' | 'Criticising Data' | 'Uncertainties & Conclusions' | 'Graphs & Logs' | 'Technique & Safety';
  frequency: 'Very High' | 'High';
  marks: number;
  title: string;
  question: string;
  markScheme: { code: string; point: string }[];
  examinerNote: string;
}

export const PAPER_STRUCTURE = {
  code: 'WPH16/01',
  title: 'Unit 6: Practical Skills in Physics II',
  duration: '1 hour 20 minutes (80 min)',
  totalMarks: 50,
  weighting: '20% of IA2 · 10% of full IAL',
  mathsMinimum: 'At least 20 marks (40%) target Level 2+ mathematics',
  availability: 'January, June, October',
  typicalSections: [
    {
      q: 'Question 1 (~10–14 marks)',
      focus: 'Measurements, Apparatus Selection, Uncertainties & Conclusions',
      timeBudget: '18 mins',
      details:
        'Reading scales (micrometer/vernier/oscilloscope), calculating mean & half-range uncertainty, compounding %U, and testing whether a measured constant agrees with a stated value.'
    },
    {
      q: 'Question 2 (~8–12 marks)',
      focus: 'Experimental Planning (Familiar or Unfamiliar Context)',
      timeBudget: '20 mins',
      details:
        'Devise a complete method to test a given physical relationship or determine a constant. Assessed against all Spec 6.3 criteria (apparatus + resolution, calibration/zero check, measurements, control variables, repeats, safety, graph/analysis).'
    },
    {
      q: 'Question 3 (~8–12 marks)',
      focus: 'Criticising Method, Implementation & Data Tables',
      timeBudget: '18 mins',
      details:
        'Identify flaws in a student’s method or results table (wrong SF, missing units, insufficient range, uneven intervals, unaveraged repeats, parallax/zero errors) and suggest realistic improvements.'
    },
    {
      q: 'Question 4 (~14–18 marks)',
      focus: 'Linearising Equations, Plotting Log/Linear Graphs & Evaluation',
      timeBudget: '24 mins',
      details:
        'Process raw data into a linearised table (commonly ln or lg), plot the graph with appropriate scale, draw line of best fit, find gradient & intercept using a large triangle, and evaluate systematic/random errors.'
    }
  ]
};

export const PLANNING_FRAMEWORK = [
  {
    step: '1. Apparatus & Instrument Detail',
    specBullet: 'Identify most appropriate apparatus with range/resolution/dimensions',
    whatToWrite: 'List specific measuring instruments and justify their resolution/range (e.g. micrometer screw gauge 0.01 mm for wire diameter; 0–100 °C thermometer resolution 0.5 °C; metre rule resolution 1 mm for pendulum length ~1 m).'
  },
  {
    step: '2. Calibration & Zero Checks',
    specBullet: 'Discuss calibration of instruments',
    whatToWrite: 'Explicitly state checking for zero error on a micrometer/vernier calipers/balance (or taring), or checking an ammeter/voltmeter reads zero with switch open.'
  },
  {
    step: '3. How to Measure Variables',
    specBullet: 'Describe how to measure IV and DV with precision techniques',
    whatToWrite: 'State the independent variable (what you change + sensible range of ≥6 values), dependent variable (what you measure), and exact technique: eye-level reading, set squares, fiducial marker at equilibrium, timing 10–20 oscillations, or light gate/data logger.'
  },
  {
    step: '4. Control Variables',
    specBullet: 'Identify and state how to control other relevant variables',
    whatToWrite: 'Name every quantity that could affect DV (e.g. temperature, total system mass M, separation distance, supply e.m.f.) and explain HOW you keep it constant (e.g. water bath, transfer masses, clamp stand).'
  },
  {
    step: '5. Repeats & Safety',
    specBullet: 'Discuss repeat readings and health & safety precautions',
    whatToWrite: 'State repeating measurements at least 3 times to identify anomalies and calculate a mean (reducing random error). Give 1–2 specific hazard → risk → precaution pairs (e.g. goggles for snapping wire/spring; tongs + minimal time for radioactive source).'
  },
  {
    step: '6. Data Processing & Graph',
    specBullet: 'Discuss how the data collected will be used',
    whatToWrite: 'Show the equation rearranged into y = mx + c, specify EXACT graph axes, state what the gradient (and intercept) equals, and show how the target constant is calculated.'
  }
];

export const COMMAND_WORDS: CommandWordItem[] = [
  { word: 'Calculate', officialDefinition: 'Obtain a numerical answer, showing relevant working. Include units.', unit6Strategy: 'Show substitution, intermediate value, final answer to matching SF + correct unit.' },
  { word: 'Determine', officialDefinition: 'Quantitative answer from stimulus, or show how answer can be reached quantitatively.', unit6Strategy: 'Often requires drawing a large gradient triangle on a graph, then substituting into an equation.' },
  { word: 'Show that', officialDefinition: 'Prove a numerical figure is as stated. Answer must be to at least ONE MORE significant figure than the given figure.', unit6Strategy: 'If the question says "about 3.4 × 10⁻³", you MUST write e.g. 3.38 × 10⁻³ (3 SF) before rounding!' },
  { word: 'Criticise', officialDefinition: 'Inspect data, a plan, or a statement; look at merits and/or faults and back judgements made.', unit6Strategy: 'Check: SF consistency, units, range, number of readings (<5–6 is too few), repeat readings, anomalies, equal spacing.' },
  { word: 'Comment on', officialDefinition: 'Synthesise a number of factors from data/information to form a judgement (>2 factors).', unit6Strategy: 'Do not just repeat numbers — link %U or % difference (<5%) AND graph scatter/intercept to form an explicit accuracy/validity verdict.' },
  { word: 'Explain', officialDefinition: 'Requires a justification or exemplification containing reasoning (can include maths).', unit6Strategy: 'Use "because..." or equations: link physical cause → experimental effect.' },
  { word: 'Describe', officialDefinition: 'Give an account of something with linked statements (no reason/justification needed).', unit6Strategy: 'Write clear, sequential steps mentioning exact apparatus and techniques.' },
  { word: 'Devise', officialDefinition: 'Plan or invent a procedure from existing principles/ideas.', unit6Strategy: 'Follow all 6 steps of the Planning Framework (apparatus, calibration, measurement, controls, repeats/safety, graph).' },
  { word: 'Deduce', officialDefinition: 'Draw/reach conclusion(s) from the information provided.', unit6Strategy: 'Quote numerical evidence (e.g. gradient, % difference, range overlap) to justify your deduction.' },
  { word: 'Evaluate', officialDefinition: 'Review information (strengths, weaknesses, alternatives, data) to come to a supported judgement.', unit6Strategy: 'Compare both sides (precision/range/systematic offsets) before giving a clear final conclusion.' },
  { word: 'Plot', officialDefinition: 'Mark points accurately on a grid and draw a line of best fit, with suitable scales and labelled axes.', unit6Strategy: 'Points >50% of grid, 1/2/5 intervals, solidus units (`y / unit`), crisp `×` plots, thin line.' },
  { word: 'Sketch', officialDefinition: 'Freehand drawing with labelled axes and key features indicated (axes not scaled).', unit6Strategy: 'Show shape (curve/straight), asymptotes, intercepts, and axis labels clearly.' },
  { word: 'Estimate', officialDefinition: 'Give an approximate value for a physical quantity, measurement, or uncertainty.', unit6Strategy: 'Use half-range or half-resolution, or order-of-magnitude reasoning to 1–2 SF.' },
  { word: 'Justify', officialDefinition: 'Give evidence to support a statement or earlier answer.', unit6Strategy: 'Always include quantitative numbers (%U, resolution ratio, or physics equation) as your evidence.' },
  { word: 'Suggest', officialDefinition: 'Use knowledge and understanding in an unfamiliar context.', unit6Strategy: 'Apply familiar Unit 1–6 practical techniques (e.g. fiducial marker, light gate, log graph) to the new setup.' }
];

export const FULL_MARKS_TIPS = [
  {
    title: 'Never write "human error"',
    detail: 'Examiners award zero marks for vague phrases like "human error" or "parallax error alone". Always specify the exact error AND fix: e.g. "human reaction time when starting/stopping the stopwatch; reduce by using a light gate or timing 20 oscillations".'
  },
  {
    title: 'Resolution ≠ Accuracy',
    detail: 'Do not say a digital instrument is "more accurate". Say it has "higher resolution (e.g. 0.01 mm vs 0.1 mm), which reduces percentage uncertainty in a single reading".'
  },
  {
    title: 'Always give the Conclusion Verdict explicitly',
    detail: 'After calculating Max/Min range or % difference, you MUST write the final sentence: "Since the accepted value (9.81 m s⁻²) lies within the uncertainty range (9.7–10.5 m s⁻²), the result is accurate" OR "Since % difference (3.2%) < 5%, the value agrees with the standard value."'
  },
  {
    title: 'Beware False Origins when reading y-intercepts',
    detail: 'If the x-axis does NOT start at x = 0, you CANNOT read the y-intercept directly off the y-axis! Pick a point (x₁, y₁) on your line of best fit, compute gradient m, and calculate c = y₁ − m·x₁.'
  },
  {
    title: 'Match Significant Figures & Decimal Places',
    detail: 'Raw readings in a table column share identical decimal places (matching instrument resolution). Processed columns use 3 SF consistently. Percentage uncertainties are quoted to 1 or 2 SF.'
  },
  {
    title: '"Show that" requires +1 Significant Figure',
    detail: 'If a question says "Show that C is about 4.7 × 10⁻⁴ F", write 4.68 × 10⁻⁴ F (3 SF) before stating "≈ 4.7 × 10⁻⁴ F".'
  }
];

export const REPEATED_QUESTIONS: RepeatedQuestionItem[] = [
  {
    id: 'rq-01',
    category: 'Criticising Data',
    frequency: 'Very High',
    marks: 4,
    title: 'Criticise a Student’s Results Table',
    question: 'A student records 4 measurements of time period T (1.2, 1.45, 1.72, 1.9 s) across a narrow range of lengths (0.30 m to 0.60 m) without repeating readings, and writes column heading "T² s". Criticise the student’s table and data.',
    markScheme: [
      { code: 'MP1', point: 'Inconsistent decimal places / significant figures in raw readings T (mix of 1 and 2 d.p.).' },
      { code: 'MP2', point: 'Too few readings (only 4 sets; at least 6 sets needed to establish a reliable trend/curve).' },
      { code: 'MP3', point: 'Range of independent variable is too small (only 0.30 m span; % uncertainty is large at small lengths).' },
      { code: 'MP4', point: 'No repeat readings taken (so anomalies cannot be spotted and random error is not reduced).' },
      { code: 'MP5', point: 'Incorrect/missing unit format in heading: should be T² / s² (not T² s).' }
    ],
    examinerNote: 'Every WPH16 paper tests table criticism. Check the 5-point checklist: Units, Decimal Places (raw), SF (processed), Number of readings (≥6), Range, and Repeats.'
  },
  {
    id: 'rq-02',
    category: 'Uncertainties & Conclusions',
    frequency: 'Very High',
    marks: 4,
    title: 'Compound %U & Test Accuracy Against Accepted Value',
    question: 'A student measures diameter d = 0.42 ± 0.01 mm, length l = 1.250 ± 0.002 m, and resistance R = 4.4 ± 0.1 Ω to obtain resistivity ρ = 4.9 × 10⁻⁷ Ω m. Given ρ = RA/l where A = πd²/4, determine the percentage uncertainty in ρ and comment on whether the wire could be constantan (accepted ρ = 4.9 × 10⁻⁷ Ω m, or compare against 4.7 × 10⁻⁷ Ω m).',
    markScheme: [
      { code: 'MP1', point: '%U(d) = (0.01 / 0.42) × 100% = 2.38%;  %U(A) = 2 × 2.38% = 4.76%.' },
      { code: 'MP2', point: '%U(R) = (0.1 / 4.4) × 100% = 2.27%;  %U(l) = (0.002 / 1.250) × 100% = 0.16%.' },
      { code: 'MP3', point: 'Total %U(ρ) = 4.76% + 2.27% + 0.16% = 7.2% (7%).' },
      { code: 'MP4', point: 'Calculate range: 4.9 × 10⁻⁷ ± 7.2% ⇒ 4.55 × 10⁻⁷ to 5.25 × 10⁻⁷ Ω m; since 4.7 × 10⁻⁷ lies within this range (or % diff = 4.3% < 7.2%), the identification is consistent/valid.' }
    ],
    examinerNote: 'Forgetting to multiply %U(d) by 2 because A ∝ d² is the #1 uncertainty mistake.'
  },
  {
    id: 'rq-03',
    category: 'Graphs & Logs',
    frequency: 'Very High',
    marks: 5,
    title: 'Power-Law Log-Log Linearisation (y = k xⁿ)',
    question: 'Theory predicts that pressure p and volume V of a gas obey p Vⁿ = k, or oscillation period T = a Lⁿ. Explain which graph to plot to determine n and k (or a) without trial and error.',
    markScheme: [
      { code: 'MP1', point: 'Take logs (lg or ln) of both sides: lg p = −n lg V + lg k  (or ln T = n ln L + ln a).' },
      { code: 'MP2', point: 'Compare with y = mx + c: plot lg p on y-axis against lg V on x-axis.' },
      { code: 'MP3', point: 'A straight line confirms the power-law relationship.' },
      { code: 'MP4', point: 'Gradient m = −n (determine using a large triangle on the line).' },
      { code: 'MP5', point: 'y-intercept c = lg k, so k = 10ᶜ (calculate via c = y − mx if x = 0 is not on the plotted grid).' }
    ],
    examinerNote: 'Spec 6.1 specifically emphasises using log-log graphs for non-exponential power laws such as Boyle’s Law.'
  },
  {
    id: 'rq-04',
    category: 'Graphs & Logs',
    frequency: 'Very High',
    marks: 4,
    title: 'Exponential Log Graph (Capacitor Discharge / Gamma Absorption)',
    question: 'Explain how a graph of ln V against t (or ln C against x) is used to determine the time constant RC (or half-thickness x₁/₂) from experimental data.',
    markScheme: [
      { code: 'MP1', point: 'State V = V₀ e⁻ᵗ/ᴿᶜ ⇒ ln V = −(1/RC) t + ln V₀.' },
      { code: 'MP2', point: 'Plot ln V (y-axis) against t (x-axis) and draw a line of best fit.' },
      { code: 'MP3', point: 'Find gradient using a large triangle (> half the line length): gradient = −1/(RC).' },
      { code: 'MP4', point: 'Time constant RC = −1 / gradient  (or for gamma: μ = −gradient and x₁/₂ = ln 2 / μ).' }
    ],
    examinerNote: 'Always include the minus sign in gradient = −1/RC so your final RC or x₁/₂ comes out positive!'
  },
  {
    id: 'rq-05',
    category: 'Technique & Safety',
    frequency: 'Very High',
    marks: 3,
    title: 'Accurate Measurement of Diameter (Wire / Cylinder / Syringe)',
    question: 'Describe how to determine an accurate mean diameter of a thin wire (or cylindrical rod / syringe nozzle) and explain why each precaution is taken.',
    markScheme: [
      { code: 'MP1', point: 'Use a micrometer screw gauge (resolution 0.01 mm) for thin wire, or vernier calipers (0.1 mm) for larger cylinder/internal diameter.' },
      { code: 'MP2', point: 'Check and record zero error when jaws/anvil are closed and subtract from readings.' },
      { code: 'MP3', point: 'Measure at least 3 positions along the length and in two perpendicular orientations at each position, then calculate mean (checks uniformity/circularity and reduces random error).' }
    ],
    examinerNote: 'Mentioning "two perpendicular directions at different points along the length" reliably scores full marks.'
  },
  {
    id: 'rq-06',
    category: 'Technique & Safety',
    frequency: 'Very High',
    marks: 3,
    title: 'Timing Oscillations Accurately',
    question: 'State three precautions a student should take when using a manual stopwatch to determine the time period T of a mass-spring system or pendulum.',
    markScheme: [
      { code: 'MP1', point: 'Place a fiducial marker (pin/splint) at the equilibrium position where the mass moves fastest.' },
      { code: 'MP2', point: 'Time 10 or 20 complete oscillations and divide total time by 10 (or 20) to reduce percentage reaction-time uncertainty.' },
      { code: 'MP3', point: 'Repeat timing 3 times, discard anomalies, and calculate mean T; start/stop counting on "0" as mass passes marker in the same direction.' }
    ],
    examinerNote: 'Always explain *why* the fiducial marker goes at equilibrium: maximum speed makes passage instant sharpest.'
  },
  {
    id: 'rq-07',
    category: 'Graphs & Logs',
    frequency: 'High',
    marks: 3,
    title: 'Diagnosing Random vs Systematic Errors from a Graph',
    question: 'A theoretical equation y = kx predicts a straight line through the origin. A student’s plotted points show noticeable scatter around a line of best fit that intersects the y-axis at +0.4 units. Identify the types of error shown.',
    markScheme: [
      { code: 'MP1', point: 'Scatter of points above and below the line of best fit indicates random errors (larger uncertainty).' },
      { code: 'MP2', point: 'Line of best fit missing the origin (non-zero y-intercept of +0.4) indicates a systematic error.' },
      { code: 'MP3', point: 'Give an appropriate physical example (e.g. uncompensated zero error, friction, or background radiation not subtracted).' }
    ],
    examinerNote: 'Appendix 10 p. 81 explicitly specifies this exact graph diagnostic rule.'
  },
  {
    id: 'rq-08',
    category: 'Uncertainties & Conclusions',
    frequency: 'High',
    marks: 3,
    title: 'Calculating Uncertainty from Repeat Readings & Judging Repeatability',
    question: 'Three repeat timings for 10 oscillations are 14.24 s, 14.58 s, and 14.32 s. Calculate mean T, its absolute uncertainty, and %U, and comment on repeatability.',
    markScheme: [
      { code: 'MP1', point: 'Mean 10T = (14.24 + 14.58 + 14.32)/3 = 14.38 s ⇒ T = 1.44 s.' },
      { code: 'MP2', point: 'Half-range of 10T = (14.58 − 14.24)/2 = 0.17 s ⇒ ΔT = 0.017 s (or ±0.02 s).' },
      { code: 'MP3', point: '%U = (0.017 / 1.438) × 100% = 1.2%; since %U < 5%, the timing measurement is repeatable (precise).' }
    ],
    examinerNote: 'You can compute %U using 10T directly (0.17 / 14.38 = 1.2%) because dividing both value and uncertainty by 10 leaves %U unchanged.'
  },
  {
    id: 'rq-09',
    category: 'Planning',
    frequency: 'Very High',
    marks: 8,
    title: '8-Mark Plan: Investigate How Variable X Affects Y (Unfamiliar Setup)',
    question: 'Devise a laboratory investigation to determine a physical constant from an unfamiliar setup (e.g. how damping amplitude decays with number of swings N, or how induced EMF varies with magnet drop height h).',
    markScheme: [
      { code: 'MP1', point: 'State specific measuring instruments with appropriate resolutions (e.g. metre rule 1 mm, micrometer 0.01 mm, stopwatch 0.01 s / oscilloscope / data logger).' },
      { code: 'MP2', point: 'State calibration / zero-error check before taking readings.' },
      { code: 'MP3', point: 'Describe clear measurement procedure for IV and DV using precision techniques (eye-level, fiducial marker, perpendicular camera, etc.).' },
      { code: 'MP4', point: 'Specify ≥2 relevant control variables and HOW each is kept constant.' },
      { code: 'MP5', point: 'State taking ≥6 values over a wide range, repeating 3 times and averaging (discarding anomalies).' },
      { code: 'MP6', point: 'Identify a specific hazard, risk, and practical safety precaution.' },
      { code: 'MP7', point: 'State exact linearised graph axes (often log/linear) matching y = mx + c.' },
      { code: 'MP8', point: 'Show how the gradient (and/or intercept) yields the target constant.' }
    ],
    examinerNote: 'Use the 6-step Planning Framework checklist so you never drop easy marks on calibration, controls, or safety.'
  },
  {
    id: 'rq-10',
    category: 'Technique & Safety',
    frequency: 'High',
    marks: 3,
    title: 'Radioactive Source Precautions & Background Correction',
    question: 'State two safety precautions when handling a gamma source in the lab and explain how background radiation affects the ln C vs x graph if omitted.',
    markScheme: [
      { code: 'MP1', point: 'Use long-handled tongs at arm’s length to maximise distance from source.' },
      { code: 'MP2', point: 'Minimise exposure time (keep source in lead-lined box except during readings) and display warning signs.' },
      { code: 'MP3', point: 'If background count rate is NOT subtracted, measured C levels off at C_bg at large x, causing the ln C vs x graph to curve upward (flatten) instead of staying straight.' }
    ],
    examinerNote: 'Students often forget why omitting background correction curves the ln C graph at large lead thickness!'
  },
  {
    id: 'rq-11',
    category: 'Technique & Safety',
    frequency: 'High',
    marks: 3,
    title: 'Thermal Losses in Specific Heat / Latent Heat Experiments',
    question: 'In a calorimetry experiment (such as CP 13 melting ice in warm water), explain how heat exchange with the surroundings affects the measured specific latent heat L, and suggest two improvements.',
    markScheme: [
      { code: 'MP1', point: 'If mixture sits below room temperature for most of the time, thermal energy enters from surroundings, melting extra ice ⇒ calculated L is lower than true value (or vice versa if mostly above room temperature).' },
      { code: 'MP2', point: 'Improvement 1: Lag/insulate the beaker (polystyrene jacket + lid).' },
      { code: 'MP3', point: 'Improvement 2: Start water as far above room temperature as it finishes below room temperature (or crush ice finely so it melts rapidly).' }
    ],
    examinerNote: 'Always think carefully about the *direction* of net heat flow (room → cold mixture vs hot water → room).'
  },
  {
    id: 'rq-12',
    category: 'Uncertainties & Conclusions',
    frequency: 'High',
    marks: 3,
    title: 'Justifying Instrument Choice to Keep %U Below 5%',
    question: 'A student needs to measure a distance of 12 mm with a percentage uncertainty below 2%. Determine whether a metre rule (res 1 mm) or vernier calipers (res 0.1 mm) should be used.',
    markScheme: [
      { code: 'MP1', point: 'Metre rule: U = ±0.5 mm ⇒ %U = (0.5 / 12) × 100% = 4.2% (> 2%, unsuitable; even worse ±1 mm = 8.3%).' },
      { code: 'MP2', point: 'Vernier calipers: U = ±0.05 mm ⇒ %U = (0.05 / 12) × 100% = 0.42% (< 2%, suitable).' },
      { code: 'MP3', point: 'Explicit conclusion choosing vernier calipers based on calculated %U values.' }
    ],
    examinerNote: 'Never pick an instrument by guesswork when numbers are given — calculate both %U values!'
  },
  {
    id: 'rq-13',
    category: 'Criticising Data',
    frequency: 'High',
    marks: 2,
    title: 'Spotting & Handling an Anomalous Reading',
    question: 'Repeat readings for voltage are 4.12 V, 4.15 V, 3.68 V, 4.10 V. Explain what the student should do before calculating the mean and uncertainty.',
    markScheme: [
      { code: 'MP1', point: 'Identify 3.68 V as an anomaly (inconsistent with the tightly clustered 4.10–4.15 V readings) and repeat that reading if possible.' },
      { code: 'MP2', point: 'Exclude 3.68 V when calculating the mean (4.12 V) and half-range uncertainty (±0.025 V).' }
    ],
    examinerNote: 'Including an obvious anomaly inflates the half-range uncertainty massively and skews the mean.'
  },
  {
    id: 'rq-14',
    category: 'Technique & Safety',
    frequency: 'High',
    marks: 3,
    title: 'Oscilloscope Settings for Accurate Time & Voltage Readings',
    question: 'Describe how to adjust an oscilloscope’s controls to minimise percentage uncertainty when measuring the period and peak voltage of an alternating signal.',
    markScheme: [
      { code: 'MP1', point: 'Adjust Y-gain (V/div) so the vertical trace occupies as much of the screen height as possible without clipping (>50%).' },
      { code: 'MP2', point: 'Adjust time-base (ms/div) so 1–3 full cycles span most of the horizontal grid.' },
      { code: 'MP3', point: 'Measure across multiple complete cycles (e.g. n cycles) and divide total time by n to reduce reading %U in T.' }
    ],
    examinerNote: 'Explain *why* filling the screen works: reading uncertainty in divisions (~±0.1 div) becomes a smaller fraction of the measurement.'
  },
  {
    id: 'rq-15',
    category: 'Uncertainties & Conclusions',
    frequency: 'High',
    marks: 3,
    title: 'Comparing Two Experimental Methods (e.g. Stopwatch vs Light Gate)',
    question: 'Two students determine g: Student A uses a manual stopwatch over a 1.0 m drop; Student B uses a light gate and data logger. Compare the uncertainties and systematic errors of both methods.',
    markScheme: [
      { code: 'MP1', point: 'Student A has a large percentage uncertainty due to human reaction time (~0.2 s) on a short fall time (~0.45 s ⇒ ~44% error!).' },
      { code: 'MP2', point: 'Student B eliminates reaction time via automated light-gate timing (±0.001 s), giving much smaller uncertainty and higher precision.' },
      { code: 'MP3', point: 'Both methods must still avoid systematic release errors (e.g. dropping cleanly from rest without initial push, and ensuring card passes vertically through gate).' }
    ],
    examinerNote: 'Quantifying reaction time (~0.2 s) relative to the measured time (~0.45 s) makes comparison answers stand out.'
  }
];
