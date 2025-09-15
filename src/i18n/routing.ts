import { defineRouting } from "next-intl/routing";

const locales = ["en", "es"];

export const routing = defineRouting({
  // A list of all locales that are supported
  locales,

  // Used when no locale matches
  defaultLocale: locales[0],
});
