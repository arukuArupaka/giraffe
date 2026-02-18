import { Icon } from "@/src/components/atoms/Icon";
import { CustomText } from "@/src/components/atoms/Text";
import { THEME } from "@/src/constants/theme";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function FriendSearch() {
  const router = useRouter();
  const [searchId, setSearchId] = useState("");

  const handleSearch = () => {
    if (searchId.trim()) {
      // TODO: IDで友達を検索するロジックをここに実装
      console.log("Searching for friend ID:", searchId);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Icon
            name="chevron-back"
            size={28}
            color={THEME.colors.primary[500]}
          />
        </TouchableOpacity>
        <CustomText variant="h2" weight="bold">
          友達を検索
        </CustomText>
        <View style={styles.spacer} />
      </View>

      <View style={styles.content}>
        <View style={styles.searchContainer}>
          <View style={styles.searchIconWrapper}>
            <Icon name="search" size={20} color={THEME.colors.text.secondary} />
          </View>
          <TextInput
            style={styles.searchInput}
            placeholder="ユーザーIDで検索"
            placeholderTextColor={THEME.colors.text.tertiary}
            value={searchId}
            onChangeText={setSearchId}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {searchId.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchId("")}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Icon
                name="close-circle"
                size={20}
                color={THEME.colors.text.secondary}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.primary,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: THEME.spacing.lg,
    paddingVertical: THEME.spacing.md,
    backgroundColor: THEME.colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border.primary,
  },
  spacer: {
    width: 28,
  },
  content: {
    padding: THEME.spacing.lg,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: THEME.spacing.md,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
  },
  searchIconWrapper: {
    marginRight: THEME.spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: THEME.spacing.md,
    fontSize: 16,
    color: THEME.colors.text.primary,
  },
});
