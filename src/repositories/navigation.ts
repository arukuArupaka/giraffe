import { router } from "expo-router";

export class NavigationService {
  static navigate(route: string, params?: any) {
    router.push({ pathname: route as any, params });
  }

  static replace(route: string, params?: any) {
    router.replace({ pathname: route as any, params });
  }

  static goBack() {
    router.back();
  }

  static canGoBack(): boolean {
    return router.canGoBack();
  }

  // タスク無双アプリ固有のナビゲーション
  static goToHome() {
    this.navigate("/(tabs)");
  }

  static goToAssignments() {
    this.navigate("/(tabs)/assignments");
  }

  static goToFriends() {
    this.navigate("/(tabs)/friends");
  }

  static goToRanking() {
    this.navigate("/(tabs)/ranking");
  }

  static goToProfile() {
    this.navigate("/(tabs)/profile");
  }

  static goToSettings() {
    this.navigate("/profile/settings");
  }

  static goToAssignmentDetail(assignmentId: string) {
    this.navigate("/assignment/[id]", { id: assignmentId });
  }

  static goToFriendProfile(friendId: string) {
    this.navigate("/friend/[id]", { id: friendId });
  }

  static goToChatRoom(roomId: string) {
    this.navigate("/chat/[id]", { id: roomId });
  }
}

