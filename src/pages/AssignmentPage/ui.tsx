import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { CustomText } from '../../widgets/atoms/Text';
import { Button } from '../../widgets/atoms/Button';
import { Icon } from '../../widgets/atoms/Icon';
import { THEME } from '../../shared/styles/theme';
import { NavigationService } from '../../shared/lib/navigation';

interface Assignment {
  id: string;
  title: string;
  subject: string;
  deadline: string;
  isSubmitted: boolean;
  daysLeft: number;
}

const mockAssignments: Assignment[] = [
  {
    id: '1',
    title: 'データベース設計レポート',
    subject: 'データベース',
    deadline: '2024-01-15',
    isSubmitted: true,
    daysLeft: 0,
  },
  {
    id: '2',
    title: 'アルゴリズム課題',
    subject: 'アルゴリズム',
    deadline: '2024-01-20',
    isSubmitted: false,
    daysLeft: 3,
  },
  {
    id: '3',
    title: 'Webアプリケーション開発',
    subject: 'Web開発',
    deadline: '2024-01-25',
    isSubmitted: false,
    daysLeft: 8,
  },
];

export const AssignmentPageUI: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'pending' | 'submitted'>('all');

  const filteredAssignments = mockAssignments.filter(assignment => {
    switch (selectedFilter) {
      case 'pending':
        return !assignment.isSubmitted;
      case 'submitted':
        return assignment.isSubmitted;
      default:
        return true;
    }
  });

  const handleAddAssignment = () => {
    NavigationService.navigate('/assignment/create');
  };

  const handleAssignmentPress = (assignmentId: string) => {
    NavigationService.navigate('/assignment/[id]', { id: assignmentId });
  };

  const renderAssignmentItem = ({ item }: { item: Assignment }) => (
    <TouchableOpacity
      style={styles.assignmentCard}
      onPress={() => handleAssignmentPress(item.id)}
    >
      <View style={styles.assignmentHeader}>
        <CustomText variant="body" weight="medium">
          {item.title}
        </CustomText>
        <View style={[
          styles.statusBadge,
          item.isSubmitted ? styles.submittedBadge : styles.pendingBadge
        ]}>
          <CustomText variant="caption" color="inverse">
            {item.isSubmitted ? '提出済み' : '未提出'}
          </CustomText>
        </View>
      </View>
      
      <CustomText variant="caption" color="secondary" style={styles.subject}>
        {item.subject}
      </CustomText>
      
      <View style={styles.assignmentFooter}>
        <View style={styles.deadlineInfo}>
          <Icon 
            name="calendar" 
            size={16} 
            color={THEME.colors.text.secondary} 
          />
          <CustomText variant="caption" color="secondary">
            締切: {item.deadline}
          </CustomText>
        </View>
        
        {!item.isSubmitted && (
          <CustomText 
            variant="caption" 
            color={item.daysLeft <= 3 ? 'error' : 'secondary'}
          >
            {item.daysLeft}日後
          </CustomText>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <CustomText variant="h2" weight="semibold">
          課題管理
        </CustomText>
        <Button
          title="追加"
          onPress={handleAddAssignment}
          size="sm"
          style={styles.addButton}
        />
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === 'all' && styles.activeFilter
          ]}
          onPress={() => setSelectedFilter('all')}
        >
          <CustomText 
            variant="caption" 
            color={selectedFilter === 'all' ? 'inverse' : 'secondary'}
          >
            すべて
          </CustomText>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === 'pending' && styles.activeFilter
          ]}
          onPress={() => setSelectedFilter('pending')}
        >
          <CustomText 
            variant="caption" 
            color={selectedFilter === 'pending' ? 'inverse' : 'secondary'}
          >
            未提出
          </CustomText>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.filterButton,
            selectedFilter === 'submitted' && styles.activeFilter
          ]}
          onPress={() => setSelectedFilter('submitted')}
        >
          <CustomText 
            variant="caption" 
            color={selectedFilter === 'submitted' ? 'inverse' : 'secondary'}
          >
            提出済み
          </CustomText>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredAssignments}
        renderItem={renderAssignmentItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background.secondary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: THEME.spacing.lg,
    backgroundColor: THEME.colors.background.primary,
  },
  addButton: {
    paddingHorizontal: THEME.spacing.md,
  },
  filterContainer: {
    flexDirection: 'row',
    padding: THEME.spacing.lg,
    gap: THEME.spacing.sm,
  },
  filterButton: {
    paddingVertical: THEME.spacing.sm,
    paddingHorizontal: THEME.spacing.md,
    borderRadius: THEME.borderRadius.full,
    backgroundColor: THEME.colors.background.primary,
    borderWidth: 1,
    borderColor: THEME.colors.border.primary,
  },
  activeFilter: {
    backgroundColor: THEME.colors.primary[500],
    borderColor: THEME.colors.primary[500],
  },
  listContainer: {
    padding: THEME.spacing.lg,
  },
  assignmentCard: {
    backgroundColor: THEME.colors.background.primary,
    padding: THEME.spacing.md,
    borderRadius: THEME.borderRadius.lg,
    marginBottom: THEME.spacing.sm,
    ...THEME.shadows.sm,
  },
  assignmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: THEME.spacing.xs,
  },
  statusBadge: {
    paddingHorizontal: THEME.spacing.sm,
    paddingVertical: THEME.spacing.xs,
    borderRadius: THEME.borderRadius.sm,
  },
  submittedBadge: {
    backgroundColor: THEME.colors.success,
  },
  pendingBadge: {
    backgroundColor: THEME.colors.warning,
  },
  subject: {
    marginBottom: THEME.spacing.sm,
  },
  assignmentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deadlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: THEME.spacing.xs,
  },
});

