import { Schema } from "effect";
import { LOCALES } from "./types";

export const LocaleSchema = Schema.Literals(LOCALES);
