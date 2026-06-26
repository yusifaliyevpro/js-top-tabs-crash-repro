import { Page } from "@/components/page";

export default function Lectures() {
  return (
    <Page
      title="Lectures"
      links={[
        { label: "Lecture 1", href: "/lectures/1/about" },
        { label: "Lecture 2", href: "/lectures/2/about" },
      ]}
    />
  );
}
