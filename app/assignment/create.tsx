import { DropdownWithLabel } from "@/src/components/molecules/DropdownWithLabel";
import { InputWithLabel } from "@/src/components/molecules/InputWithLabel";
import { CustomText } from "@/src/components/atoms/Text";
import { THEME } from "@/src/constants/theme";
import { NavigationService } from "@/src/repositories/navigation";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Button } from "../../src/components/atoms/Button";

// フォーム用の型定義
interface AssignmentFormData {
  title: string;
  subject: string;
  dayOfWeek: string;
  period: string;
  deadline: string;
  content: string;
  submissionMethod: "" | "manaba" | "respon" | "email" | "print" | "other";
  submissionFormat:
    | ""
    | "pdf"
    | "word"
    | "excel"
    | "powerpoint"
    | "paper"
    | "other";
}

export default function AssignmentCreatePage() {
  const CONTENT_MAX_LENGTH = 100;

  const [formData, setFormData] = useState<AssignmentFormData>({
    title: "",
    subject: "",
    dayOfWeek: "",
    period: "",
    deadline: "",
    content: "",
    submissionMethod: "",
    submissionFormat: "",
  });

  const handleSave = () => {
    // TODO: Assignment型に変換してAPIに送信
    // const assignment: Partial<Assignment> = {
    //   title: formData.title,
    //   subject: formData.subject,
    //   dayOfWeek: formData.dayOfWeek,
    //   period: Number(formData.period),
    //   deadline: new Date(formData.deadline),
    //   content: formData.content,
    //   submissionMethod: formData.submissionMethod || undefined,
    //   submissionFormat: formData.submissionFormat || undefined,
    //   isSubmitted: false,
    //   tags: [],
    // };
    NavigationService.goBack();
  };

  const handleCancel = () => {
    NavigationService.goBack();
  };

  const contentLength = formData.content.length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <InputWithLabel
          label="課題タイトル"
          value={formData.title}
          onChangeText={(text) => setFormData({ ...formData, title: text })}
          placeholder="例: 実験レポート"
        />

        <InputWithLabel
          label="授業名"
          value={formData.subject}
          onChangeText={(text) => setFormData({ ...formData, subject: text })}
          placeholder="例: 実験A"
        />

        <InputWithLabel
          label="曜日"
          value={formData.dayOfWeek}
          onChangeText={(text) => setFormData({ ...formData, dayOfWeek: text })}
          placeholder="例: 月曜日"
        />

        <InputWithLabel
          label="何限目"
          value={formData.period}
          onChangeText={(text) => setFormData({ ...formData, period: text })}
          placeholder="例: 3限目"
        />

        <InputWithLabel
          label="締切日"
          value={formData.deadline}
          onChangeText={(text) => setFormData({ ...formData, deadline: text })}
          placeholder="例: 2025-12-31"
        />

        <InputWithLabel
          label="課題内容"
          labelRight={
            <CustomText
              variant="caption"
              color={
                contentLength >= CONTENT_MAX_LENGTH ? "error" : "secondary"
              }
            >
              {contentLength} / {CONTENT_MAX_LENGTH}文字
            </CustomText>
          }
          value={formData.content}
          onChangeText={(text) => {
            if (text.length <= CONTENT_MAX_LENGTH) {
              setFormData({ ...formData, content: text });
            }
          }}
          placeholder="課題内容を入力してください（100文字以内）"
          maxLength={CONTENT_MAX_LENGTH}
          multiline
          numberOfLines={4}
        />

        <DropdownWithLabel
          label="提出方法"
          value={formData.submissionMethod}
          onValueChange={(value) =>
            setFormData({
              ...formData,
              submissionMethod: value as AssignmentFormData["submissionMethod"],
            })
          }
          options={[
            { label: "manaba", value: "manaba" },
            { label: "respon", value: "respon" },
            { label: "メール", value: "email" },
            { label: "印刷提出", value: "print" },
            { label: "その他", value: "other" },
          ]}
          placeholder="提出方法を選択してください"
        />

        <DropdownWithLabel
          label="提出形式"
          value={formData.submissionFormat}
          onValueChange={(value) =>
            setFormData({
              ...formData,
              submissionFormat: value as AssignmentFormData["submissionFormat"],
            })
          }
          options={[
            { label: "PDF", value: "pdf" },
            { label: "Word", value: "word" },
            { label: "Excel", value: "excel" },
            { label: "PowerPoint", value: "powerpoint" },
            { label: "紙", value: "paper" },
            { label: "その他", value: "other" },
          ]}
          placeholder="提出形式を選択してください"
        />

        <View style={styles.buttonContainer}>
          <Button
            title="キャンセル"
            onPress={handleCancel}
            variant="outline"
            style={styles.cancelButton}
          />
          <Button title="保存" onPress={handleSave} style={styles.saveButton} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  form: {
    padding: THEME.spacing.lg,
    paddingBottom: 400,
    gap: THEME.spacing.md,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: THEME.spacing.md,
    marginTop: THEME.spacing.xxl,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 1,
  },
});
