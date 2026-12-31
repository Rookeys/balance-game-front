import { getGetGameStatusQueryKey } from "@/api/orval/client/main-page-controller/main-page-controller"
import { GameDetailResponse } from "@/api/orval/model/gameDetailResponse"
import GameDetailPageClient from "@/app/(routes)/(ssr)/game/[id]/_components/GameDetailPageClient"
import JsonLd from "@/components/JsonLd"
import { FetchPrefetchBoundary } from "@/lib/providers/FetchPrefetchBoundary"
import { getCategoryLabel } from "@/utils/getCategoryLabel"
import { QueryClient } from "@tanstack/react-query"
import { Metadata, ResolvingMetadata } from "next"
import { notFound } from "next/navigation"

async function GameBreadcrumbJsonLd({ id }: { id: string }) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_ROOT}/api/v1/games/${id}`, {
    cache: "force-cache",
    next: { revalidate: 300 }
  })

  if (!res.ok) return null

  const { title, categories }: GameDetailResponse = await res.json()
  const category = categories?.[0] ?? "VIEW_ALL"
  const items = [
    { name: "짱픽", item: "https://zznpk.com" },
    { name: `${getCategoryLabel(category)} 월드컵`, item: `https://zznpk.com/category/${category.toLowerCase()}` },
    { name: title, item: `https://zznpk.com/game/${id}` }
  ]

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item }))
      }}
    />
  )
}

interface Params {
  id: string
}

interface GameDetailPageProps {
  params: Promise<Params>
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_ROOT}/api/v1/games/${id}`, {
    cache: "force-cache",
    next: { revalidate: 300 }
  })

  if (!res.ok) return {}

  const data = await res.json()

  const title = data.title ?? "게임 상세"
  const description = [
    data.description,
    `${data.totalResourceNums ?? 0}개 후보 중 하나를 뽑는 이상형 월드컵, 짱픽에서 로그인 없이 바로 플레이해 보세요!`
  ]
    .filter(Boolean)
    .join(" - ")

  return {
    title,
    description,
    alternates: { canonical: `https://zznpk.com/game/${id}` },
    openGraph: {
      title,
      description,
      url: `https://zznpk.com/game/${id}`,
      images: (await parent).openGraph?.images
    },
    twitter: {
      title,
      description,
      images: (await parent).twitter?.images
    }
  }
}

export const revalidate = 300
export const dynamic = "force-static"

export default async function GameDetailPage({ params }: GameDetailPageProps) {
  const { id } = await params
  const queryClient = new QueryClient()

  return (
    <section className="mt-[20px] flex flex-col items-center gap-[28px] px-[16px] md:mt-[40px] md:gap-[40px] md:px-[24px] lg:px-0">
      <FetchPrefetchBoundary
        prefetchActions={fetch(`${process.env.NEXT_PUBLIC_API_ROOT}/api/v1/games/${id}`, {
          cache: "force-cache",
          next: { revalidate: 300 }
        })}
        queryKey={getGetGameStatusQueryKey(Number(id))}
        queryClient={queryClient}
        onError={notFound}
      >
        <GameDetailPageClient />
        <GameBreadcrumbJsonLd id={id} />
      </FetchPrefetchBoundary>
    </section>
  )
}
