import React, { createContext, ReactNode, useContext, useState } from "react";
import { FriendModel } from "../../../models/Friend/model";
import { Friend } from "../../../models/Friend/types";

interface FriendContextType {
  friends: Friend[];
  friendRequests: Friend[];
  addFriend: (friendId: string) => void;
  acceptFriendRequest: (requestId: string) => void;
  rejectFriendRequest: (requestId: string) => void;
  removeFriend: (friendId: string) => void;
  getFriendsByLevel: (minLevel: number) => Friend[];
  searchFriends: (query: string) => Friend[];
}

const FriendContext = createContext<FriendContextType | undefined>(undefined);

interface FriendProviderProps {
  children: ReactNode;
}

export const FriendProvider: React.FC<FriendProviderProps> = ({ children }) => {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [friendRequests, setFriendRequests] = useState<Friend[]>([]);

  const addFriend = (friendId: string) => {
    // 友達リクエストを送信するロジック
    const newRequest = FriendModel.createFriend({
      id: Date.now().toString(),
      userId: "current_user_id", // 実際の実装では現在のユーザーIDを取得
      friendId,
      status: "pending",
      createdAt: new Date(),
    });

    setFriendRequests((prev) => [...prev, newRequest]);
  };

  const acceptFriendRequest = (requestId: string) => {
    const request = friendRequests.find((req) => req.id === requestId);
    if (!request) return;

    const newFriend = FriendModel.createFriend({
      ...request,
      status: "accepted",
    });

    setFriends((prev) => [...prev, newFriend]);
    setFriendRequests((prev) => prev.filter((req) => req.id !== requestId));
  };

  const rejectFriendRequest = (requestId: string) => {
    setFriendRequests((prev) => prev.filter((req) => req.id !== requestId));
  };

  const removeFriend = (friendId: string) => {
    setFriends((prev) => prev.filter((friend) => friend.friendId !== friendId));
  };

  const getFriendsByLevel = (minLevel: number) => {
    return friends.filter((friend) => friend.friend.level >= minLevel);
  };

  const searchFriends = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    return friends.filter((friend) =>
      friend.friend.nickname.toLowerCase().includes(lowercaseQuery)
    );
  };

  const value: FriendContextType = {
    friends,
    friendRequests,
    addFriend,
    acceptFriendRequest,
    rejectFriendRequest,
    removeFriend,
    getFriendsByLevel,
    searchFriends,
  };

  return (
    <FriendContext.Provider value={value}>{children}</FriendContext.Provider>
  );
};

export const useFriend = () => {
  const context = useContext(FriendContext);
  if (context === undefined) {
    throw new Error("useFriend must be used within a FriendProvider");
  }
  return context;
};
