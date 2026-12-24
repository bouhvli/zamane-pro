import { z } from "zod";

/** YYYY-MM-DD that is a day on the calendar (no 31 February), from year 1 on: what Postgres' date accepts. */
export const isoDate = (message: string) => z.iso.date(message).refine((d) => d >= "0001-01-01", message);
