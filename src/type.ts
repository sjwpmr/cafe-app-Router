export type Category = "아시아" | "미주" | "유럽" | "오세아니아"

export type Tab = "전체" | Category

export type Menu = {
  id: number
  name: string
  countryCode: string
  category: Category
  price: number
  emoji: string
  color: string
  desc: string
}

export type CartItem = Menu & { count: number }

export type OrderInfo = { count: number; total: number }
