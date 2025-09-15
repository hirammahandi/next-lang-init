import { getTranslations, setRequestLocale } from "next-intl/server";
import { FC } from "react";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

const HomePage: FC<HomePageProps> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();

  return (
    <div>
      <h1>{t("global.title")}</h1>
      <p>{t("global.description")}</p>
    </div>
  );
};

export default HomePage;
