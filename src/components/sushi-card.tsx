import * as AC from "@bacons/apple-colors";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

export interface SushiItem {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  category: "nigiri" | "maki" | "sashimi" | "special";
}

interface SushiCardProps {
  item: SushiItem;
  onPress: () => void;
}

export default function SushiCard({ item, onPress }: SushiCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: AC.secondarySystemGroupedBackground as any,
        borderRadius: 16,
        borderCurve: "continuous",
        padding: 16,
        marginBottom: 12,
        opacity: pressed ? 0.6 : 1,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      })}
    >
      <View style={{ flexDirection: "row", gap: 16, alignItems: "center" }}>
        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 12,
            borderCurve: "continuous",
            backgroundColor: AC.tertiarySystemGroupedBackground as any,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 48 }}>{item.emoji}</Text>
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: "600",
              color: AC.label as any,
            }}
          >
            {item.name}
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: AC.secondaryLabel as any,
            }}
            numberOfLines={2}
          >
            {item.description}
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: AC.systemGreen as any,
              marginTop: 4,
              fontVariant: ["tabular-nums"],
            }}
          >
            ${item.price.toFixed(2)}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
