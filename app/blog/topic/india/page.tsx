import BlogTopic, { topicMeta } from "@/components/BlogTopic";

export const metadata = topicMeta("india");

export default function Page() {
  return <BlogTopic hub="india" />;
}
