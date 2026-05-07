import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface NavItem {
  label: string;
  active: boolean;
  onPress: () => void;
}

export default function NavigationBar({ items }: { items: NavItem[] }) {
  return (
    <View style={styles.container}>
      {items.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.item, item.active && styles.active]}
          onPress={item.onPress}
        >
          <Text
            style={[styles.label, item.active && styles.activeLabel]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#000",
    borderTopWidth: 1,
    borderTopColor: "#333",
  },
  item: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  active: {
    borderBottomWidth: 3,
    borderBottomColor: "#fff",
  },
  label: {
    fontSize: 12,
    color: "#aaa",
  },
  activeLabel: {
    color: "#fff",
    fontWeight: "bold",
  },
});
