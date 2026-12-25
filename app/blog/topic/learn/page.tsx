import BlogTopic, { topicMeta } from "@/components/BlogTopic";

export const metadata = topicMeta("learn");

export default function Page() {
  return <BlogTopic hub="learn" />;
}
