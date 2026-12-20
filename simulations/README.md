# Simulations

Each simulation lives in simulations/<name>/ with:
  sim.<ext>     the runnable code (language named in its README)
  README.md     which derivation it tests, the predictions by id,
                how to run it, no accounts
  results.md    prediction-by-prediction outcome: CONFIRMED /
                REFUTED / INDETERMINATE, with the numbers

A simulation that refutes a derivation does not edit the
derivation; it files its results and the derivation's status
label drops back for rework.
