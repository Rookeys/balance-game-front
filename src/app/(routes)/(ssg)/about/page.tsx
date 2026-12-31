import Footer from "@/components/Footer"
import HeaderSSG from "@/components/HeaderSSG"
import JsonLd from "@/components/JsonLd"
import { categories } from "@/constants/categories"
import { Metadata } from "next"
import Link from "next/link"

export const dynamic = "force-static"

const title = "이상형 월드컵·밸런스게임 사이트 소개"
const description =
  "짱픽(zznpk)은 이상형 월드컵을 무료로 플레이하고 직접 만들 수 있는 사이트입니다. 이용 방법, 밸런스게임과의 차이, 자주 묻는 질문을 확인하세요."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://zznpk.com/about" }
}

const faqs = [
  {
    question: "짱픽은 어떤 사이트인가요?",
    answer:
      "짱픽(zznpk.com)은 이용자가 직접 만든 이상형 월드컵을 플레이하고 공유하는 한국어 사이트입니다. 연예인, 음식, 애니, 동물, 음악, 영화 등 주제별로 월드컵을 찾을 수 있습니다."
  },
  {
    question: "회원가입 없이 플레이할 수 있나요?",
    answer:
      "네. 월드컵 플레이는 로그인 없이 웹 브라우저에서 바로 할 수 있습니다. 월드컵을 만들거나 댓글을 쓸 때는 로그인이 필요합니다."
  },
  {
    question: "이용 요금이 있나요?",
    answer: "아니요. 월드컵을 플레이하고 만드는 기능은 무료입니다."
  },
  {
    question: "이상형 월드컵과 밸런스게임은 무엇이 다른가요?",
    answer:
      "둘 다 두 가지 선택지 중 하나를 고르는 게임입니다. 밸런스게임은 보통 질문 하나에 한 번 답하고 끝나지만, 이상형 월드컵은 고른 후보가 다음 라운드로 올라가 최종 우승자 하나가 남을 때까지 이어집니다."
  },
  {
    question: "이상형 월드컵은 어떻게 만드나요?",
    answer:
      "로그인한 뒤 월드컵 만들기에서 제목, 설명, 카테고리를 입력하고 후보로 쓸 이미지나 유튜브 영상 링크를 등록하면 됩니다."
  },
  {
    question: "모바일 앱도 있나요?",
    answer: "안드로이드 앱을 구글 플레이 스토어에서 받을 수 있습니다. 다른 기기에서는 모바일 웹으로 이용할 수 있습니다."
  }
]

const headingClassName = "font-sb-aggro-medium text-heading-4 md:text-heading-3"

export default function AboutPage() {
  return (
    <>
      <HeaderSSG />
      <article className="mx-auto mt-[20px] flex max-w-[800px] flex-col gap-[48px] px-[16px] text-body2-regular text-label-normal md:mt-[40px] md:px-[24px]">
        <section className="flex flex-col gap-[16px]">
          <h1 className="break-keep font-sb-aggro-medium text-heading-2 md:text-heading-1">
            짱픽: 이상형 월드컵을 즐기고 만드는 사이트
          </h1>
          <p>
            짱픽(zznpk)은 이상형 월드컵을 무료로 플레이하고 직접 만들어 공유할 수 있는 사이트입니다. 밸런스게임처럼 둘
            중 하나를 고르는 방식이며, 로그인 없이 바로 시작할 수 있습니다.
          </p>
        </section>

        <section className="flex flex-col gap-[16px]">
          <h2 className={headingClassName}>플레이 방법</h2>
          <ol className="flex list-inside list-decimal flex-col gap-[8px]">
            <li>인기 월드컵이나 카테고리에서 마음에 드는 월드컵을 고릅니다.</li>
            <li>후보 수에 맞춰 몇 강부터 시작할지 선택합니다.</li>
            <li>두 후보 중 더 끌리는 쪽을 골라 최종 우승자를 가립니다.</li>
            <li>랭킹과 댓글에서 다른 사람들의 선택과 비교합니다.</li>
          </ol>
        </section>

        <section className="flex flex-col gap-[16px]">
          <h2 className={headingClassName}>카테고리별 이상형 월드컵</h2>
          <ul className="flex flex-wrap gap-[8px]">
            {categories.map(({ value, label }) => (
              <li key={value}>
                <Link
                  href={`/category/${value.toLowerCase()}`}
                  className="block rounded-[8px] bg-fill-normal px-[16px] py-[8px] text-label-regular"
                >
                  {label} 월드컵
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-[24px]">
          <h2 className={headingClassName}>자주 묻는 질문</h2>
          {faqs.map(({ question, answer }) => (
            <div key={question} className="flex flex-col gap-[8px]">
              <h3 className="text-body1-bold">{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </section>
      </article>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
          }))
        }}
      />
    </>
  )
}
