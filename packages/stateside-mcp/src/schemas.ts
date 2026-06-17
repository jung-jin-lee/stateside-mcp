import { z } from "zod";

const StringOrArray = z.union([z.string(), z.array(z.string()).min(1)]);

export const SampleFiltersSchema = z
  .object({
    state: StringOrArray.optional().describe(
      "US state as 2-letter USPS code (NOT full name). Single string or array. e.g. 'CA' or ['CA','TX']",
    ),
    city: StringOrArray.optional().describe(
      "City name (exact match). Pair with `state` to disambiguate. e.g. 'Houston'",
    ),
    sex: z.enum(["Male", "Female"]).optional(),
    age_range: z
      .tuple([z.number().int().min(0), z.number().int().max(110)])
      .optional()
      .describe("[min, max] age range"),
    education_level: StringOrArray.optional().describe(
      "Highest education level. Use persona_stats(group_by='education_level') to list exact values.",
    ),
    bachelors_field: StringOrArray.optional().describe(
      "Bachelor's degree field. Use persona_stats(group_by='bachelors_field') to list exact values.",
    ),
    occupation_contains: z
      .string()
      .optional()
      .describe("Occupation substring match (case-insensitive)"),
    marital_status: StringOrArray.optional().describe(
      "Marital status. Use persona_stats(group_by='marital_status') to list exact values.",
    ),
  })
  .strict();

export const SampleInputSchema = z.object({
  filters: SampleFiltersSchema.optional(),
  n: z
    .number()
    .int()
    .min(1)
    .max(20)
    .describe("Number of personas to sample (1-20)"),
  seed: z.number().int().optional().describe("Seed for reproducibility"),
});

export const GetInputSchema = z.object({
  uuid: z.string().describe("Persona UUID (32-char hex)"),
});

export const PanelInputSchema = z.object({
  filters: SampleFiltersSchema.optional(),
  n: z.number().int().min(1).max(20),
  stratify_by: z
    .enum(["state", "age_decade", "education_level", "sex"])
    .optional()
    .describe(
      "Stratification dimension: sample evenly across this column's values to guarantee diversity",
    ),
  seed: z.number().int().optional(),
});

export const StatsInputSchema = z.object({
  group_by: z
    .enum([
      "state",
      "city",
      "sex",
      "age_decade",
      "marital_status",
      "education_level",
      "bachelors_field",
      "occupation",
    ])
    .describe(
      "Aggregation column. age_decade buckets by 10-year bands (20s, 30s, …).",
    ),
  filters: SampleFiltersSchema.optional().describe(
    "Filters to narrow the aggregated population (optional)",
  ),
  limit: z
    .number()
    .int()
    .min(1)
    .max(300)
    .optional()
    .describe("Number of buckets to return (default: 50, descending by count)"),
});

export const SearchInputSchema = z.object({
  query: z
    .string()
    .min(1)
    .describe(
      "Natural-language query. Semantically matched against persona/hobbies/career_goals fields. " +
        "English recommended. e.g. 'introverted person who loves books', 'working parent passionate about the environment'",
    ),
  n: z
    .number()
    .int()
    .min(1)
    .max(20)
    .describe("Number of personas to return (1-20)"),
  filters: SampleFiltersSchema.optional().describe(
    "Post-filter the search results by demographics (e.g. state, age_range)",
  ),
});

export const DescribeSchemaInputSchema = z.object({});
