import type { Menu, Tab } from "../type";

// 카테고리 탭에 보여 줄 이름 ("전체"는 모든 국가)
export const categories: Tab[] = ["전체", "아시아", "미주", "유럽", "오세아니아"];

// category는 위 categories 중 하나예요
// price는 1단위(일본·베트남은 100단위) 기준 원화(KRW) 환율 예시입니다.
export const menus: Menu[] = [
  { id: 1, name: "미국 (USD)", countryCode: "US", category: "미주", price: 1380, emoji: "🇺🇸", color: "#DCFCE7", desc: "전 세계에서 가장 널리 쓰이는 기축통화, 미국 달러예요." },
  { id: 2, name: "일본 (JPY 100)", countryCode: "JP", category: "아시아", price: 910, emoji: "🇯🇵", color: "#FEE2E2", desc: "가까운 일본 여행의 필수 화폐, 엔화예요. (100엔 기준)" },
  { id: 3, name: "유럽연합 (EUR)", countryCode: "EU", category: "유럽", price: 1490, emoji: "🇪🇺", color: "#DBEAFE", desc: "프랑스, 독일, 이탈리아 등 유로존 국가에서 쓰는 유로예요." },
  { id: 4, name: "영국 (GBP)", countryCode: "GB", category: "유럽", price: 1750, emoji: "🇬🇧", color: "#EDE9FE", desc: "영국 여행 및 유학 시 필요한 파운드 스털링이에요." },
  { id: 5, name: "중국 (CNY)", countryCode: "CN", category: "아시아", price: 190, emoji: "🇨🇳", color: "#FFE4E6", desc: "중국 본토에서 사용하는 위안화예요." },
  { id: 6, name: "베트남 (VND 100)", countryCode: "VN", category: "아시아", price: 5.5, emoji: "🇻🇳", color: "#FEF3C7", desc: "다낭, 나트랑 등 베트남 여행에 쓰이는 동화예요. (100동 기준)" },
  { id: 7, name: "태국 (THB)", countryCode: "TH", category: "아시아", price: 40, emoji: "🇹🇭", color: "#E0E7FF", desc: "방콕, 치앙마이 여행 시 사용하는 태국 바트예요." },
  { id: 8, name: "대만 (TWD)", countryCode: "TW", category: "아시아", price: 43, emoji: "🇹🇼", color: "#F1F5F9", desc: "대만 야시장과 미식 여행에 필요한 신대만 달러예요." },
  { id: 9, name: "필리핀 (PHP)", countryCode: "PH", category: "아시아", price: 24, emoji: "🇵🇭", color: "#FEF9C3", desc: "세부, 보라카이 휴양지에서 사용하는 필리핀 페소예요." },
  { id: 10, name: "싱가포르 (SGD)", countryCode: "SG", category: "아시아", price: 1020, emoji: "🇸🇬", color: "#FCE7F3", desc: "깔끔한 도시 국가 싱가포르에서 쓰는 싱가포르 달러예요." },
  { id: 11, name: "홍콩 (HKD)", countryCode: "HK", category: "아시아", price: 177, emoji: "🇭🇰", color: "#FFEDD5", desc: "홍콩 쇼핑과 야경 투어에 쓰이는 홍콩 달러예요." },
  { id: 12, name: "캐나다 (CAD)", countryCode: "CA", category: "미주", price: 1000, emoji: "🇨🇦", color: "#FEE2E2", desc: "단풍국의 화폐, 캐나다 달러예요." },
  { id: 13, name: "호주 (AUD)", countryCode: "AU", category: "오세아니아", price: 910, emoji: "🇦🇺", color: "#ECFDF5", desc: "시드니, 멜버른 여행 및 워킹홀리데이 필수 통화예요." },
  { id: 14, name: "뉴질랜드 (NZD)", countryCode: "NZ", category: "오세아니아", price: 830, emoji: "🇳🇿", color: "#F7FEE7", desc: "대자연의 나라 뉴질랜드에서 사용하는 달러예요." },
  { id: 15, name: "스위스 (CHF)", countryCode: "CH", category: "유럽", price: 1580, emoji: "🇨🇭", color: "#FFF1F2", desc: "알프스 여행에 필요한 스위스 프랑이에요." },
  { id: 16, name: "멕시코 (MXN)", countryCode: "MX", category: "미주", price: 75, emoji: "🇲🇽", color: "#FFFBEB", desc: "칸쿤 신혼여행 및 멕시코 여행에 쓰이는 페소예요." },
];