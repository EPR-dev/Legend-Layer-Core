import { dirname, resolve } from "node:path";
import { eventCollectionSchema } from "./event-schema.ts";
import { locationCollectionSchema } from "./location-schema.ts";
import { passportCollectionSchema } from "./passport-schema.ts";
import { projectConfigSchema, type ProjectConfig } from "./schema.ts";
import { trailCollectionSchema } from "./trail-schema.ts";
import { readJsonFile } from "../core/read-json.ts";
import { parseWithSchema, ProjectValidationError } from "../core/validation-error.ts";

export const DEFAULT_PROJECT_CONFIG =
  "examples/regional-tourism-destination/project.config.json";

export const EXAMPLE_PROJECT_CONFIGS = [
  "examples/heritage-walking-trail/project.config.json",
  "examples/regional-food-festival/project.config.json",
  "examples/regional-tourism-destination/project.config.json",
  "examples/conservation-interpretation/project.config.json",
] as const;

export type LoadedProject = {
  configPath: string;
  config: ProjectConfig;
};

function resolveDataPath(configPath: string, relativePath: string): string {
  return resolve(dirname(configPath), relativePath);
}

export function resolveProjectConfigPath(
  cwd: string,
  envValue: string | undefined,
): string {
  return resolve(cwd, envValue && envValue.length > 0 ? envValue : DEFAULT_PROJECT_CONFIG);
}

export function loadAndValidateProject(configPath: string): LoadedProject {
  const config = parseWithSchema(
    projectConfigSchema,
    readJsonFile(configPath),
    configPath,
  );

  const locationsPath = resolveDataPath(configPath, config.data.locations);
  const trailsPath = resolveDataPath(configPath, config.data.trails);
  const eventsPath = resolveDataPath(configPath, config.data.events);
  const passportPath = resolveDataPath(configPath, config.data.passport);

  const locations = parseWithSchema(
    locationCollectionSchema,
    readJsonFile(locationsPath),
    locationsPath,
  );
  const trails = parseWithSchema(
    trailCollectionSchema,
    readJsonFile(trailsPath),
    trailsPath,
  );
  parseWithSchema(eventCollectionSchema, readJsonFile(eventsPath), eventsPath);
  parseWithSchema(
    passportCollectionSchema,
    readJsonFile(passportPath),
    passportPath,
  );

  const locationIds = new Set(locations.locations.map((location) => location.id));
  trails.trails.forEach((trail) => {
    trail.stops.forEach((stop) => {
      if (!locationIds.has(stop.locationId)) {
        throw new ProjectValidationError(
          trailsPath,
          `✖ Trail "${trail.id}" refers to unknown location "${stop.locationId}".`,
        );
      }
    });
  });

  if (
    (config.contentStatus === "fictional" || config.contentStatus === "illustrative") &&
    !/fictional|illustrative/i.test(
      `${config.project.name} ${config.project.description} ${config.project.clientOrganisation}`,
    )
  ) {
    throw new ProjectValidationError(
      configPath,
      "✖ Demonstration configurations must identify the project as fictional or illustrative in the name, organisation, or description.",
    );
  }

  return { configPath, config };
}

export function validateAllExampleProjects(cwd: string): LoadedProject[] {
  return EXAMPLE_PROJECT_CONFIGS.map((relativePath) =>
    loadAndValidateProject(resolve(cwd, relativePath)),
  );
}
