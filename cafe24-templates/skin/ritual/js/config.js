/**
 * RITUAL — operator config (edit this file only for storefront copy/links)
 * Empty string hides the related UI when script.js runs.
 */
window.RITUAL_CONFIG = {
  brandName: "RITUAL",
  topbarText: "5만원 이상 무료배송 · 평일 오후 2시 이전 주문 당일출고",
  hero: {
    brand: "RITUAL",
    lead: "바르기 전에, 오늘의 순서를 고르세요.",
    ctaLabel: "루틴 살펴보기",
    ctaHref: "#ritual-steps",
    slides: [
      "/SkinImg/hero-1.svg",
      "/SkinImg/hero-2.svg"
    ]
  },
  concerns: [
    { label: "수분", href: "/category/moisture/1/" },
    { label: "진정", href: "/category/calm/2/" },
    { label: "각질", href: "/category/exfoliate/3/" },
    { label: "탄력", href: "/category/firm/4/" },
    { label: "모공", href: "/category/pore/5/" }
  ],
  ritualSteps: [
    {
      num: "01",
      title: "씻기",
      desc: "잔여물만 남기지 않게, 가볍게.",
      href: "/category/cleanse/10/"
    },
    {
      num: "02",
      title: "정돈",
      desc: "다음 단계가 잘 스며들도록.",
      href: "/category/tone/11/"
    },
    {
      num: "03",
      title: "보습",
      desc: "하루의 마지막 레이어.",
      href: "/category/moisturize/12/"
    }
  ],
  story: {
    title: "제형부터 보여주는 상세",
    body: "용기 사진 다음에, 펴 바른 결을 둡니다. 성분은 짧게, 사용 순서는 분명하게.",
    href: "/shopinfo/company.html",
    image: "/SkinImg/story.svg"
  },
  detailCommonImages: {
    top: "",
    bottom: ""
  },
  consult: {
    label: "카카오 상담",
    href: ""
  },
  freeShippingThreshold: 50000
};
