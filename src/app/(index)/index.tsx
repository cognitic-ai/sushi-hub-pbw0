import * as AC from "@bacons/apple-colors";
import SushiCard from "@/components/sushi-card";
import { sushiData } from "@/data/sushi-data";
import { Link } from "expo-router";
import { ScrollView, Text, View } from "react-native";

export default function IndexRoute() {
  const categories = [
    { key: "nigiri", label: "Nigiri" },
    { key: "maki", label: "Maki Rolls" },
    { key: "sashimi", label: "Sashimi" },
    { key: "special", label: "Special Rolls" },
  ];

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        backgroundColor: AC.systemGroupedBackground as any,
      }}
    >
      <View
        style={{
          padding: 16,
          paddingTop: process.env.EXPO_OS === "web" ? 80 : 16,
        }}
      >
        {categories.map((category) => {
          const items = sushiData.filter(
            (item) => item.category === category.key
          );
          if (items.length === 0) return null;

          return (
            <View key={category.key} style={{ marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: "700",
                  color: AC.label as any,
                  marginBottom: 12,
                }}
              >
                {category.label}
              </Text>
              {items.map((item) => (
                <Link key={item.id} href={`/${item.id}`} asChild>
                  <SushiCard item={item} onPress={() => {}} />
                </Link>
              ))}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}
