import { getGetMainGameListQueryKey } from "@/api/orval/client/main-page-controller/main-page-controller"
import { GetMainGameListSortType } from "@/api/orval/model/getMainGameListSortType"
import { FetchPrefetchBoundary } from "@/lib/providers/FetchPrefetchBoundary"
import { QueryClient } from "@tanstack/react-query"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import qs from "qs"
import { Suspense } from "react"
import Banner from "./_components/Banner"
import GameCreateSuggestionCTA from "./_components/GameCreateSuggestionCTA"
import MonthlyTrendingGames from "./_components/MonthlyTrendingGames"
import RecentlyGames from "./_components/RecentlyGames"
import SearchAndCategory from "./_components/SearchAndCategory"
import SkeletonList from "./_components/SkeletonCardList"
import SkeletonSimpleCardList from "./_components/SkeletonSimpleCardList"
import WeeklyTrendingGames from "./_components/WeeklyTrendingGames"
import { getServerSession } from "next-auth"
import { authOptions } from "@/auth"
import RandomPlayButton from "@/components/RandomPlayButton"
import JsonLd from "@/components/JsonLd"
import Link from "next/link"

export const metadata: Metadata = {
  title: { absolute: "짱픽 - 이상형 월드컵·밸런스게임 사이트" },
  description:
    "짱픽은 로그인 없이 무료로 즐기는 이상형 월드컵 사이트입니다. 밸런스게임처럼 둘 중 하나를 골라 최애를 뽑고, 나만의 월드컵도 만들어 보세요!",
  alternates: { canonical: "https://zznpk.com" },
  robots: {
    index: true,
    follow: true
  }
}

export default async function RootPage() {
  const queryClient = new QueryClient()

  const session = await getServerSession(authOptions)

  const accessToken = session?.access_token

  return (
    <section className="flex flex-col items-center gap-[40px]">
      <Banner />
      <section className="flex w-full flex-col items-center gap-[40px] px-[16px] md:gap-[60px] md:px-[24px] lg:px-[120px]">
        <SearchAndCategory />
        <h1 className="sr-only">짱픽 - 이상형 월드컵·밸런스게임 사이트</h1>
        <Suspense fallback={<SkeletonList title="주간 인기 월드컵 TOP 10" updateTime={"5분"} />}>
          <FetchPrefetchBoundary
            prefetchActions={fetch(
              `${process.env.NEXT_PUBLIC_API_ROOT}/api/v1/games/list?${qs.stringify({ size: 10, sortType: GetMainGameListSortType.WEEK })}`,
              {
                cache: "force-cache",
                next: { revalidate: 300 },
                headers: {
                  ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
                }
              }
            )}
            queryKey={getGetMainGameListQueryKey({ size: 10, sortType: GetMainGameListSortType.WEEK })}
            queryClient={queryClient}
            onError={notFound}
          >
            <WeeklyTrendingGames />
          </FetchPrefetchBoundary>
        </Suspense>
        <Suspense fallback={<SkeletonSimpleCardList title="최근 등록된 월드컵" updateTime="10초" />}>
          <FetchPrefetchBoundary
            prefetchActions={fetch(
              `${process.env.NEXT_PUBLIC_API_ROOT}/api/v1/games/list?${qs.stringify({
                size: 10,
                sortType: GetMainGameListSortType.RECENT
              })}`,
              {
                cache: "force-cache",
                next: { revalidate: 10 },
                headers: {
                  ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
                }
              }
            )}
            queryKey={getGetMainGameListQueryKey({
              size: 10,
              sortType: GetMainGameListSortType.RECENT
            })}
            queryClient={queryClient}
            onError={notFound}
          >
            <RecentlyGames />
          </FetchPrefetchBoundary>
        </Suspense>
        <Suspense fallback={<SkeletonList title="월간 인기 월드컵 TOP 10" updateTime="5분" />}>
          <FetchPrefetchBoundary
            prefetchActions={fetch(
              `${process.env.NEXT_PUBLIC_API_ROOT}/api/v1/games/list?${qs.stringify({
                size: 10,
                sortType: GetMainGameListSortType.MONTH
              })}`,
              {
                cache: "force-cache",
                next: { revalidate: 300 },
                headers: {
                  ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {})
                }
              }
            )}
            queryKey={getGetMainGameListQueryKey({
              size: 10,
              sortType: GetMainGameListSortType.MONTH
            })}
            queryClient={queryClient}
            onError={notFound}
          >
            <MonthlyTrendingGames />
          </FetchPrefetchBoundary>
        </Suspense>
        <GameCreateSuggestionCTA />
        <section className="flex w-full max-w-[1200px] flex-col gap-[12px]">
          <h2 className="font-sb-aggro-medium text-heading-4 md:text-heading-3">짱픽은 어떤 사이트인가요?</h2>
          <p className="text-label-regular text-label-neutral md:text-body2-regular">
            짱픽(zznpk)은 이상형 월드컵을 무료로 플레이하고 직접 만들어 공유할 수 있는 사이트입니다. 밸런스게임처럼 둘
            중 하나를 고르는 방식이며, 로그인 없이 바로 시작할 수 있습니다.
          </p>
          <Link href="/about" className="w-fit text-label-bold text-primary-hover md:text-body2-bold">
            짱픽 이용 방법과 자주 묻는 질문 보기
          </Link>
        </section>
        <RandomPlayButton />
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              name: "짱픽",
              alternateName: ["zznpk", "Zznpk"],
              url: "https://zznpk.com",
              inLanguage: "ko",
              description: "이상형 월드컵을 무료로 플레이하고 직접 만들어 공유하는 사이트"
            },
            {
              "@type": "Organization",
              name: "짱픽",
              url: "https://zznpk.com",
              logo: "https://zznpk.com/images/zznpk_logo_color.webp",
              sameAs: [
                "https://www.instagram.com/zzn_pk",
                "https://play.google.com/store/apps/details?id=com.rookeys.balancegame"
              ]
            }
          ]
        }}
      />
    </section>
  )
}
