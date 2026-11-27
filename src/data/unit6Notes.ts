export interface GlossaryItem {
  term: string;
  definition: string;
  examContext: string;
  source: 'Spec Appendix 10' | 'Unit 6 Definitions';
}

export interface InstrumentItem {
  instrument: string;
  resolution: string;
  typicalRange: string;
  singleReadingUncertainty: string;
  techniqueTips: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Accuracy',
    definition: 'A quality denoting the closeness of agreement between a measurement result and the true value. It cannot be quantified directly and is influenced by both random and systematic errors.',
    examContext: 'In conclusions, test accuracy via the Max/Min uncertainty range (if %U is known) or % difference < 5% (if no %U is given).',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Precision',
    definition: 'A quality denoting the closeness of agreement (consistency) between values obtained by repeated measurement — influenced only by random effects. A measurement is precise if values cluster closely together.',
    examContext: 'High precision does NOT mean accurate! A zero error gives tightly clustered (precise) yet inaccurate readings.',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Validity',
    definition: 'A measurement is valid if it measures what it is supposed to be measuring — depending on both the experimental method and the instruments used.',
    examContext: 'For example, failing to control temperature in Boyle’s Law or extrapolating beyond a spring’s elastic limit makes results invalid.',
    source: 'Spec Appendix 10'
  },
  {
    term: 'True Value',
    definition: 'The value that would have been obtained in an ideal measurement — with the exception of a fundamental constant, the true value is considered unknowable.',
    examContext: 'Used as the benchmark when evaluating accuracy (e.g. g = 9.81 m s⁻², L_ice = 336 J g⁻¹).',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Repeatability',
    definition: 'Precision obtained when measurement results are obtained by a single operator using a single method over a short timescale.',
    examContext: 'Appendix 10 notes an overall percentage uncertainty < 5% indicates a determination is likely repeatable.',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Reproducibility',
    definition: 'Precision obtained when measurement results are obtained by different operators using different pieces of apparatus or methods.',
    examContext: 'Harder test of data quality than repeatability.',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Uncertainty',
    definition: 'The interval within which the true value can be considered to lie with a given level of confidence (e.g. 20 °C ± 2 °C).',
    examContext: 'Estimated from half the resolution (single reading) or half the range (repeats).',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Error (Random vs Systematic)',
    definition: 'The difference between a measurement result and the true value (NOT a mistake). Random error causes unpredictable scatter around the mean (reduced by repeats + averaging). Systematic error shifts all readings by a fixed amount or proportion (cannot be fixed by repeats — change technique/calibrate zero error).',
    examContext: 'On a graph expected through (0, 0): large scatter = random error; non-zero intercept = systematic error.',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Resolution',
    definition: 'The smallest measuring interval (smallest change in quantity causing a visible change in reading) and the source of uncertainty in a single reading.',
    examContext: 'Example: metre rule resolution = 1 mm (uncertainty ±0.5 mm); digital 0.1 A ammeter resolution = 0.1 A (uncertainty ±0.05 A).',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Sensitivity',
    definition: 'The smallest change of input that can be detected by an instrument (or change in output per unit change in input).',
    examContext: 'An NTC thermistor is most sensitive at lower temperatures where dR/dθ is steepest.',
    source: 'Unit 6 Definitions'
  },
  {
    term: 'Calibration',
    definition: 'Comparing the reading of one instrument with another of known accuracy, or checking/setting zero before taking measurements.',
    examContext: 'In CP 12, plotting R against θ creates a thermistor calibration curve.',
    source: 'Unit 6 Definitions'
  },
  {
    term: 'Absolute & Percentage Uncertainty',
    definition: 'Absolute uncertainty is a fixed quantity with units (e.g. 7.0 ± 0.6 V). Percentage uncertainty expresses it as a percentage of the reading: (uncertainty / measurement) × 100%, quoted to 1 or 2 SF.',
    examContext: 'Multiplying/dividing/powers add %U; adding/subtracting adds absolute uncertainties.',
    source: 'Unit 6 Definitions'
  },
  {
    term: 'Significant Figures (SF)',
    definition: 'Indicates a measurement’s precision/resolution. Record raw readings to the resolution of the instrument (consistent decimal places); record processed values to consistent SF (usually 3 SF, matching or 1 more than raw SF).',
    examContext: 'Never copy 8 digits from a calculator into a results table!',
    source: 'Spec Appendix 10'
  },
  {
    term: 'Control, Independent & Dependent Variables',
    definition: 'Independent variable: altered deliberately. Dependent variable: measured as outcome. Control variable: kept constant to ensure a fair test.',
    examContext: 'Planning questions always require naming how each control variable is held constant.',
    source: 'Unit 6 Definitions'
  },
  {
    term: 'Micrometer Screw Gauge',
    definition: 'Precision length instrument with resolution 0.01 mm and typical range 0–25 mm.',
    examContext: 'Check zero error with anvil closed; measure diameter at multiple orientations & places and average; use ratchet so wire/lead is not squashed.',
    source: 'Unit 6 Definitions'
  },
  {
    term: 'Vernier Calipers',
    definition: 'Precision length instrument with resolution 0.1 mm (digital often 0.01 mm) and typical range 0–300 mm.',
    examContext: 'Ideal for internal syringe diameter (CP 14), lead sheet thickness (CP 15), or sphere diameter (CP 10).',
    source: 'Unit 6 Definitions'
  }
];

export const INSTRUMENTS_GUIDE: InstrumentItem[] = [
  {
    instrument: 'Metre rule',
    resolution: '1 mm (0.001 m)',
    typicalRange: '0 – 1000 mm',
    singleReadingUncertainty: '±0.5 mm (or ±1 mm if aligning two ends / parallax)',
    techniqueTips: 'Use set squares to check vertical/perpendicular alignment; read perpendicular to scale to avoid parallax error.'
  },
  {
    instrument: 'Vernier calipers',
    resolution: '0.1 mm (digital: 0.01 mm)',
    typicalRange: '0 – 150 mm / 300 mm',
    singleReadingUncertainty: '±0.05 mm (or ±0.1 mm conservative)',
    techniqueTips: 'Use inside jaws for internal diameter (CP 14); check zero reading when jaws are fully closed.'
  },
  {
    instrument: 'Micrometer screw gauge',
    resolution: '0.01 mm',
    typicalRange: '0 – 25 mm',
    singleReadingUncertainty: '±0.005 mm (or ±0.01 mm)',
    techniqueTips: 'Use friction ratchet to apply constant force; record zero error and subtract it; take perpendicular repeats.'
  },
  {
    instrument: 'Digital stopwatch',
    resolution: '0.01 s',
    typicalRange: '0 – 9999 s',
    singleReadingUncertainty: 'Human reaction time ≈ ±0.1 s to ±0.2 s dominates!',
    techniqueTips: 'Time 10–20 oscillations with a fiducial marker at equilibrium (CP 16), or use light gates / data logger (CP 09).'
  },
  {
    instrument: 'Digital top-pan balance',
    resolution: '0.1 g or 0.01 g',
    typicalRange: '0 – 2000 g',
    singleReadingUncertainty: '±0.05 g (for 0.1 g res) or ±0.005 g',
    techniqueTips: 'Press Tare/Zero with empty beaker; shield from draughts; remove thermometer/stirrer before final weighing (CP 13).'
  },
  {
    instrument: 'Liquid-in-glass thermometer',
    resolution: '0.5 °C or 1 °C',
    typicalRange: '−10 °C to 110 °C',
    singleReadingUncertainty: '±0.5 °C (for 1 °C divisions)',
    techniqueTips: 'Stir water continuously; wait for thermal equilibrium; read meniscus at eye level (CP 12, CP 13).'
  },
  {
    instrument: 'Digital multimeter (V / A / Ω)',
    resolution: '0.01 V / 0.001 A / 1 Ω',
    typicalRange: 'Switchable ranges',
    singleReadingUncertainty: '± half the last displayed digit',
    techniqueTips: 'Use lowest range that does not overload to maximise SF/resolution; never use ohmmeter on a live powered circuit (CP 12).'
  },
  {
    instrument: 'Oscilloscope',
    resolution: 'Depends on Y-gain & time-base',
    typicalRange: 'mV–50 V/div; µs–s/div',
    singleReadingUncertainty: '± half smallest grid subdivision (typically ±0.1–0.2 div)',
    techniqueTips: 'Adjust Y-gain and time-base so trace fills >50% of screen; measure across multiple cycles to cut %U in T.'
  }
];

export const UNCERTAINTY_RULES = [
  {
    title: '1. Single Reading (or identical repeat readings)',
    formula: 'Uncertainty U = ± (½ × resolution)',
    example: 'Metre rule (1 mm resolution) reading 64 mm ⇒ 64.0 ± 0.5 mm. Digital ammeter (0.1 A resolution) reading 0.4 A ⇒ 0.4 ± 0.05 A.'
  },
  {
    title: '2. Repeated Readings (non-identical)',
    formula: 'U = ± ½ × (max − min)   [or |furthest reading − mean|]',
    example: 'Readings 66, 65, 61 mm (mean 64 mm): half-range = (66 − 61)/2 = ±2.5 mm. Always exclude clear anomalies before computing mean/range.'
  },
  {
    title: '3. Percentage Uncertainty (%U)',
    formula: '%U = (U / value) × 100%   (quote to 1 or 2 SF)',
    example: 'For 64 ± 2.5 mm: %U = (2.5 / 64) × 100% = 3.9%. Note: radius r = d/2 has the EXACT SAME %U as diameter d!'
  },
  {
    title: '4. Compounding Uncertainties',
    formula: 'Multiply/Divide: add %U  |  Powers (xⁿ): multiply %U by |n|  |  Add/Subtract: add absolute U',
    example: 'Density ρ = m / L³ ⇒ %U(ρ) = %U(m) + 3 × %U(L). Wall thickness (d_ext − d_int)/2 ⇒ add absolute Δd_ext + Δd_int, then divide sum & uncertainty by 2.'
  },
  {
    title: '5. Testing Accuracy in Conclusions (Appendix 10)',
    formula: 'Method A (if %U known): check if accepted value lies inside [value − U, value + U].   Method B (from graph with no %U): calculate % difference = |measured − accepted|/accepted × 100% and check if < 5%.',
    example: 'Measured g = 10.1 m s⁻² ± 4% ⇒ min = 9.7 m s⁻². Since 9.81 ≥ 9.7, g is within experimental uncertainty (accurate). Without %U: |10.1 − 9.81|/9.81 = 3.0% < 5% ⇒ accurate.'
  }
];

export const GRAPH_TABLE_RULES = [
  {
    category: 'Results Tables',
    rules: [
      'Column headings MUST have quantity and unit separated by a solidus `/` or in brackets, e.g. `T² / s²` or `ln(V / V)`.',
      'Raw readings in a column must have consistent decimal places matching the instrument resolution (e.g. `12.0, 14.5, 18.0`, not `12, 14.5, 18`).',
      'Processed values (e.g. `T²`, `1/V`, `ln C`) must be recorded to a consistent number of significant figures — usually 3 SF (3–4 SF accepted when crossing a power of 10 like 9.82 → 10.2).'
    ]
  },
  {
    category: 'Plotting & Scales',
    rules: [
      'Choose sensible linear scales (1, 2, or 5 × 10ⁿ per major grid square — NEVER 3, 7, 9) so plotted points span at least half the grid in both x and y.',
      'You do NOT need to start at (0, 0) unless checking a y-intercept or proportionality — if using a false origin, clearly label the starting tick.',
      'Plot points cleanly using small crosses (`×`) or encircled dots within ½ grid square accuracy.',
      'Draw a single thin, continuous straight line (or smooth curve) of best fit with roughly equal points above and below, ignoring clearly circled anomalies.'
    ]
  },
  {
    category: 'Gradients & Intercepts',
    rules: [
      'Draw a large gradient triangle covering MORE than half the length of the line of best fit.',
      'Read triangle coordinates directly from the line (NEVER from raw table points unless they lie right on the line).',
      'Include units on your gradient (y-unit ÷ x-unit) and check sign (e.g. negative gradient for `ln V` vs `t` or `ln C` vs `x`).',
      'To find a y-intercept when x₀ ≠ 0: substitute a point `(x, y)` on the line and the gradient `m` into `c = y − mx`!'
    ]
  }
];
