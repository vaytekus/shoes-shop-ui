'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'

const navItems = [
  { label: 'Редагувати профіль', href: '/profile' },
  { label: 'Змінити пароль', href: '/profile/password' },
]

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const accessToken = useAuthStore(state => state.accessToken)
  const isInitialized = useAuthStore(state => state.isInitialized)
  const router = useRouter()

  useEffect(() => {
    if (isInitialized && !accessToken) router.push(`/login?from=${pathname}`)
  }, [isInitialized, accessToken])

  if (!isInitialized || !accessToken) return null

  return (
    <div className="flex-1 flex flex-col">
      <nav className="md:hidden border-b border-gray-100 flex">
        {navItems.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex-1 py-3 text-sm text-center transition-colors border-b-2 ${
              pathname === item.href
                ? 'border-gray-900 text-gray-900 font-medium'
                : 'border-transparent text-gray-500'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="w-full max-w-7xl mx-auto px-4 py-6 md:py-10 flex gap-10">
        <aside className="hidden md:block w-64 shrink-0">
          <nav className="flex flex-col">
            {navItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 text-sm transition-colors border-l-2 ${
                  pathname === item.href
                    ? 'border-gray-900 text-gray-900 font-medium'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  )
}
