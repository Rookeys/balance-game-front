import { CustomPageImplGameListResponse } from "@/api/orval/model/customPageImplGameListResponse"
import { GameListResponse } from "@/api/orval/model/gameListResponse"
import { GetMainGameListSortType } from "@/api/orval/model/getMainGameListSortType"
import { categories } from "@/constants/categories"
import type { MetadataRoute } from "next"
import qs from "qs"

const HOST = "https://zznpk.com"

// 빌드 시점이 아니라 요청 시점에 생성해 새 게임이 재배포 없이 반영되게 함
export const dynamic = "force-dynamic"

async function getAllGames() {
  const games: GameListResponse[] = []
  let cursorId: number | undefined
  let hasNext = true

  while (hasNext) {
    const query = qs.stringify({ size: 100, sortType: GetMainGameListSortType.RECENT, cursorId })
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_ROOT}/api/v1/games/list?${query}`, {
      cache: "force-cache",
      next: { revalidate: 3600 }
    })

    // 일부만 담긴 sitemap을 200으로 내보내느니 5xx로 응답해 크롤러가 재시도하게 함
    if (!res.ok) throw new Error(`sitemap 게임 목록 조회 실패: ${res.status}`)

    const page: CustomPageImplGameListResponse = await res.json()
    const content = page.content ?? []
    games.push(...content)
    cursorId = content.at(-1)?.roomId
    hasNext = Boolean(page.hasNext && cursorId)
  }

  return games
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const games = await getAllGames()

  return [
    { url: HOST },
    { url: `${HOST}/about` },
    ...categories.map(({ value }) => ({ url: `${HOST}/category/${value.toLowerCase()}` })),
    ...games.map(({ roomId, createdAt }) => ({ url: `${HOST}/game/${roomId}`, lastModified: createdAt }))
  ]
}
