interface Props {
  data: Record<string, unknown>
}

export default function JsonLd({ data }: Props) {
  return (
    <script
      type="application/ld+json"
      // 게임 제목은 사용자 입력이므로 </script> 로 태그를 빠져나가지 못하게 이스케이프
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
