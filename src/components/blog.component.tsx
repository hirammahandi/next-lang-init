"use client";

import { useTranslations } from "next-intl";

export const Blog = () => {
  const t = useTranslations("blog");

  return (
    <section>
      <h2>{t("title")}</h2>
      <p>{t("description")}</p>
    </section>
  );
};
