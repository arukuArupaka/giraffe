import {
  DisplayRanking,
  RankingRecord,
  SemesterType,
} from "../models/Ranking/types";

/**
 * 指定日時から現在のセメスターと学年度を返す。
 *   春セメスター: 4〜9月  (year = 西暦年)
 *   秋セメスター: 10〜3月 (10〜12月は当年、1〜3月は前年を学年度とする)
 */
export function getCurrentSemester(date: Date = new Date()): {
  semester: SemesterType;
  year: number;
} {
  const month = date.getMonth() + 1; // 1-indexed
  if (month >= 4 && month <= 9) {
    return { semester: "spring", year: date.getFullYear() };
  }
  // 秋: 10〜12月は当年度、1〜3月は前年度
  const year = month >= 10 ? date.getFullYear() : date.getFullYear() - 1;
  return { semester: "fall", year };
}

/**
 * 現在のセメスターに該当するレコードを抽出する。
 */
export function filterCurrentSemester(
  records: RankingRecord[],
): RankingRecord[] {
  const { semester, year } = getCurrentSemester();
  return records.filter((r) => r.semester === semester && r.year === year);
}

/**
 * 指定学年度 (spring + fall 両方) のレコードを抽出する。
 */
export function filterAnnual(
  records: RankingRecord[],
  year?: number,
): RankingRecord[] {
  const targetYear = year ?? getCurrentSemester().year;
  return records.filter((r) => r.year === targetYear);
}

/**
 * 同一ユーザーの複数レコードを submissionCount で合算する。
 * その他フィールドは最初に見つかったレコードの値を使用する。
 */
export function aggregateByUser(records: RankingRecord[]): RankingRecord[] {
  const map = new Map<string, RankingRecord>();
  for (const r of records) {
    if (map.has(r.userId)) {
      const existing = map.get(r.userId)!;
      map.set(r.userId, {
        ...existing,
        submissionCount: existing.submissionCount + r.submissionCount,
      });
    } else {
      map.set(r.userId, { ...r });
    }
  }
  return Array.from(map.values());
}

/**
 * レコードを submissionCount の降順でソートし、
 * 1 始まりの順位を付与した DisplayRanking[] を返す。
 */
export function computeRankings(records: RankingRecord[]): DisplayRanking[] {
  return records
    .slice()
    .sort((a, b) => b.submissionCount - a.submissionCount)
    .map((r, index) => ({
      userId: r.userId,
      nickname: r.userName,
      submissionCount: r.submissionCount,
      rank: index + 1,
      avatarKey: r.avatarKey,
      level: r.level ?? 1,
      title: r.title ?? "初心者",
      experience: r.experience ?? 0,
      university: r.university,
      department: r.department,
      departmentDetail: r.departmentDetail,
      grade: r.grade,
      hometown: r.hometown,
    }));
}

/**
 * モックDB から今期（現在のセメスター）のランキングを返す。
 * semesterInfo を渡した場合はその値を使い、省略した場合のみ getCurrentSemester() を呼ぶ。
 */
export function getCurrentSemesterRankings(
  records: RankingRecord[],
  semesterInfo?: { semester: SemesterType; year: number },
): DisplayRanking[] {
  const info = semesterInfo ?? getCurrentSemester();
  const filtered = records.filter(
    (r) => r.semester === info.semester && r.year === info.year,
  );
  return computeRankings(aggregateByUser(filtered));
}

/**
 * モックDB から通年（spring + fall 合算）のランキングを返す。
 */
export function getAnnualRankings(
  records: RankingRecord[],
  year?: number,
): DisplayRanking[] {
  return computeRankings(aggregateByUser(filterAnnual(records, year)));
}
