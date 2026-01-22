import * as AC from "@bacons/apple-colors";
import { sushiData } from "@/data/sushi-data";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";

export default function SushiDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = sushiData.find((s) => s.id === id);

  if (!item) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: AC.systemGroupedBackground as any,
        }}
      >
        <Text style={{ fontSize: 18, color: AC.secondaryLabel as any }}>
          Sushi not found
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{
        backgroundColor: AC.systemGroupedBackground as any,
      }}
    >
      <View style={{ padding: 24, gap: 24 }}>
        <View
          style={{
            width: "100%",
            aspectRatio: 1,
            maxWidth: 300,
            alignSelf: "center",
            borderRadius: 24,
            borderCurve: "continuous",
            backgroundColor: AC.secondarySystemGroupedBackground as any,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 12,
          }}
        >
          <Text style={{ fontSize: 120 }}>{item.emoji}</Text>
        </View>

        <View style={{ gap: 12 }}>
          <Text
            style={{
              fontSize: 32,
              fontWeight: "700",
              color: AC.label as any,
            }}
          >
            {item.name}
          </Text>

          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: AC.systemGreen as any,
              fontVariant: ["tabular-nums"],
            }}
          >
            ${item.price.toFixed(2)}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: AC.secondarySystemGroupedBackground as any,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 20,
            gap: 8,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: AC.label as any,
            }}
          >
            Description
          </Text>
          <Text
            style={{
              fontSize: 16,
              lineHeight: 24,
              color: AC.secondaryLabel as any,
            }}
            selectable
          >
            {item.description}
          </Text>
        </View>

        <View
          style={{
            backgroundColor: AC.secondarySystemGroupedBackground as any,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 20,
            gap: 8,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "600",
              color: AC.label as any,
            }}
          >
            Category
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: AC.secondaryLabel as any,
              textTransform: "capitalize",
            }}
          >
            {item.category}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
