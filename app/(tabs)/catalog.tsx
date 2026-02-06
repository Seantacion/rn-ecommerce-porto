import { useEffect } from "react";
import { FlatList, Text, View } from "react-native";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
// import { fetchCatalog } from '../../features/catalog/catalogSlice';
import { selectCatalogItems } from "../../features/catalog/catalogSelector";

export default function CatalogScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCatalogItems);

  useEffect(() => {
    // dispatch(fetchCatalog());
  }, []);

  return (
    <View style={{ padding: 16 }}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={{ marginBottom: 8 }}>
            {item.name} - Rp{item.price.toLocaleString()}
          </Text>
        )}
      />
    </View>
  );
}
