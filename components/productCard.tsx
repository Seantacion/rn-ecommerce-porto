import { Image, Pressable, Text, View } from "react-native";

type Props = {
  title: string;
  price: number;
  image: string;
  onPress: () => void;
};

export default function ProductCard({ title, price, image, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        flex: 1,
        borderWidth: 1,
        borderRadius: 14,
        overflow: "hidden",
      }}
    >
      <Image source={{ uri: image }} style={{ width: "100%", height: 140 }} />
      <View style={{ padding: 10, gap: 6 }}>
        <Text style={{ fontWeight: "700" }} numberOfLines={1}>
          {title}
        </Text>
        <Text style={{ opacity: 0.8 }}>Rp {price.toLocaleString("id-ID")}</Text>
      </View>
    </Pressable>
  );
}
