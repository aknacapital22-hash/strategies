import BlogTopic, { topicMeta } from "@/components/BlogTopic";

export const metadata = topicMeta("us");

export default function Page() {
  return <BlogTopic hub="us" />;
}
