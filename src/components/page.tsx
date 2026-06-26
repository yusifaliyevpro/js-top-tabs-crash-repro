import { Link, type Href } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  links?: { label: string; href: Href }[];
};

export function Page({ title, links }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {links?.map((l) => (
        <Link key={String(l.href)} href={l.href} style={styles.link}>
          {l.label}
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
    backgroundColor: "#0f172a",
  },
  title: { fontSize: 20, fontWeight: "700", color: "#f1f5f9" },
  link: {
    backgroundColor: "#2563eb",
    color: "#fff",
    fontWeight: "700",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    overflow: "hidden",
  },
});
