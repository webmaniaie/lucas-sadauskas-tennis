import { coachConfig as demoConfig } from "./coach.config";
import { stressConfig } from "./stress.config";

export const configVariant =
  process.env.NEXT_PUBLIC_COACH_CONFIG === "stress" ? "stress" : "demo";

export const coachConfig = configVariant === "stress" ? stressConfig : demoConfig;
