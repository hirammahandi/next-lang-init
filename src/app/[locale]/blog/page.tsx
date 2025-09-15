import { Blog } from "@/components/blog.component";
import { setRequestLocale } from "next-intl/server";
import { FC } from "react";

type BlogPageProps = {
  params: Promise<{ locale: string }>;
};

const BlogPage: FC<BlogPageProps> = async ({ params }) => {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div>
      <Blog />
    </div>
  );
};

export default BlogPage;
