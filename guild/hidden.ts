// 길드원 페이지에서 숨기는 항목(간소화). 목록은 guild/hidden.json 에서 관리(통계 이미지 스크립트와 공유).
// 숨김 = 화면·편집기·통계 이미지에서만 빠짐. 이미 저장된 값은 데이터에 그대로 남아 있어,
// 여기서 이름을 지우면 예전 값과 함께 다시 나타난다.
import type { GuildTable } from './types'
import hidden from './hidden.json'

/** 진행 현황 표에서 숨기는 열 이름. */
export const HIDDEN_COLUMNS = new Set<string>(hidden.columns)
/** 숨기는 마병(soldiers.json 이름). */
export const HIDDEN_SOLDIERS = new Set<string>(hidden.soldiers)
/** 숨기는 방어덱 영웅(defenseHeroes.json 영문명). */
export const HIDDEN_HEROES = new Set<string>(hidden.heroes)

/** 화면·편집기에서 숨길 열인지. */
export function isHiddenColumn(header: string): boolean {
  return HIDDEN_COLUMNS.has(header) || HIDDEN_SOLDIERS.has(header) || HIDDEN_HEROES.has(header)
}

/** 숨김 열을 뺀 표시용 사본(원본 데이터는 그대로). */
export function visibleTable(t: GuildTable): GuildTable {
  if (!t.headers.some(isHiddenColumn)) return t
  const keep = t.headers.map((h) => !isHiddenColumn(h))
  return {
    ...t,
    headers: t.headers.filter((_, i) => keep[i]),
    rows: t.rows.map((r) => r.filter((_, i) => keep[i])),
  }
}
