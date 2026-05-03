"use client"

import { Home, ShoppingBag, BarChart3, User } from "lucide-react"

interface NavItem {
  icon: React.ElementType
  label: string
  active?: boolean
}

const navItems: NavItem[] = [
  { icon: Home, label: "Home", active: true },
  { icon: ShoppingBag, label: "Meus Pedidos" },
  { icon: BarChart3, label: "Minhas Vendas" },
  { icon: User, label: "Perfil" },
]

export function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-black border-t border-[#1a1a1a] px-2 py-1 safe-area-bottom">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => (
          <button
            key={item.label}
            className="flex flex-col items-center gap-0.5 py-2 px-3 transition-all min-w-[44px] min-h-[44px] relative"
            aria-label={item.label}
          >
            {item.active && (
              <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#5BE096] rounded-full shadow-[0_0_10px_#5BE096]" />
            )}
            <item.icon 
              className={`h-6 w-6 ${
                item.active 
                  ? "text-[#5BE096] drop-shadow-[0_0_8px_rgba(91,224,150,0.6)]" 
                  : "text-gray-500"
              }`} 
            />
            <span 
              className={`text-[10px] ${
                item.active 
                  ? "text-[#5BE096] font-medium" 
                  : "text-gray-500"
              }`}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  )
}
