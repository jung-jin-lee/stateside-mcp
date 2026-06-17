import type { SchemaInfo } from "./types.js";

export const DATASET_NAME = "nvidia/Nemotron-Personas-USA";
export const DATASET_VERSION = "2026-04";
export const DATASET_CITATION =
  "NVIDIA Nemotron-Personas-USA (CC BY 4.0) — https://huggingface.co/datasets/nvidia/Nemotron-Personas-USA";
export const TOTAL_RECORDS = 1_000_000;

export const SEX_VALUES = ["Male", "Female"] as const;

// Category labels below are the ACTUAL values observed in the dataset
// (snake_case, lowercase). Verified against the parquet — do not "prettify"
// them or filters will silently return 0 rows. `state` is a 2-letter USPS
// code ('CA','TX',…), NOT a full name.
export const MARITAL_STATUS_VALUES = [
  "never_married",
  "married_present",
  "divorced",
  "widowed",
  "separated",
] as const;

export const EDUCATION_LEVEL_VALUES = [
  "less_than_9th",
  "9th_12th_no_diploma",
  "high_school",
  "some_college",
  "associates",
  "bachelors",
  "graduate",
] as const;

// "" (empty string) means no bachelor's degree — the largest bucket (~75%).
export const BACHELORS_FIELD_VALUES = [
  "",
  "stem",
  "stem_related",
  "arts_humanities",
  "business",
  "education",
] as const;

export const SCHEMA: SchemaInfo = {
  filterable_columns: [
    {
      name: "state",
      type: "categorical",
      description:
        "US state as a 2-letter USPS code (NOT a full name). 50 states + DC + PR (52 total). e.g. 'CA', 'TX', 'NY'. Use persona_stats(group_by='state') to list all codes.",
      cardinality: 52,
    },
    {
      name: "city",
      type: "categorical",
      description:
        "City name, full form (high cardinality). Exact match — single string or array. e.g. 'Houston'. Pair with `state` to disambiguate same-named cities.",
    },
    {
      name: "sex",
      type: "categorical",
      description: "Sex",
      allowed_values: SEX_VALUES,
    },
    {
      name: "age",
      type: "range",
      description: "Age. Filter with age_range: [min, max].",
      range: [0, 110],
    },
    {
      name: "marital_status",
      type: "categorical",
      description: "Marital status (snake_case).",
      allowed_values: MARITAL_STATUS_VALUES,
    },
    {
      name: "education_level",
      type: "categorical",
      description: "Highest education level (snake_case, ordered low→high).",
      allowed_values: EDUCATION_LEVEL_VALUES,
    },
    {
      name: "bachelors_field",
      type: "categorical",
      description:
        "Bachelor's degree field (snake_case). Empty string \"\" = no bachelor's degree (~75% of population).",
      allowed_values: BACHELORS_FIELD_VALUES,
    },
    {
      name: "occupation",
      type: "freetext",
      description:
        "Occupation, snake_case lowercase (567 distinct values, e.g. 'registered_nurse'). occupation_contains: case-insensitive substring match (e.g. 'nurse').",
    },
  ],
  total_records: TOTAL_RECORDS,
  data_version: DATASET_VERSION,
  citation: DATASET_CITATION,
};
