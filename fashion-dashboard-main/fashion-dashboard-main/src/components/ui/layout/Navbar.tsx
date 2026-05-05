'use client'
import { FiSettings } from 'react-icons/fi'
import Link from 'next/link'
import { navBarLists } from '@/utilities/navigation/navbar'
import { usePathname } from 'next/navigation'
import { cn } from '@/utilities/functions'
import { useAppSelector } from '@/hooks/ReduxHooks'
import { useEffect, useState } from 'react'
import { Dropdown, Placeholder } from 'rsuite'
import GetIconComponent from '@/lib/reactIcons'
import { CgProfile } from 'react-icons/cg'
import { SiNextdotjs } from 'react-icons/si'
import { NavigationProps } from '@/types'
import { Logo } from '@/assets/svgs'

function Navbar() {
  const [nav, setNav] = useState<NavigationProps[]>(navBarLists)
  const pathName = usePathname()
  const [showSettingsLink, setShowSettingsLink] = useState<boolean>(false)

  return (
    <nav className="sticky z-50 rounded-b-lg bg-white shadow-lg shadow-[#A5A3AE73]">
      <div className="flex items-center justify-between border-b px-7 py-3">
        <div className="flex items-center gap-4">
          <Logo className="text-primary-500 w-16" />
          <h4 className="text-2xl font-semibold text-primary-500">
            hamza <span className="text-secondary-500">oliver</span> factory
          </h4>
        </div>
      </div>
      {nav.length ? (
        <div
          className={cn(
            'flex flex-col flex-wrap gap-4 px-7 py-3 sm:flex-row sm:items-center',
          )}
        >
          {nav.map((navLink, index) => {
            const IconComponent = GetIconComponent(navLink.Icon)

            return (
              <div
                className="flex w-full items-center gap-4 sm:w-auto"
                key={index}
              >
                {navLink.title ? (
                  <Link
                    href={
                      navLink.queryLink
                        ? navLink.link! + '?' + navLink.queryLink
                        : navLink.link!
                    }
                    className={cn(
                      'flex w-full items-center gap-4 rounded-lg p-3 transition-all hover:text-primary-500 sm:w-auto',
                      {
                        'bg-gradient-to-tr from-primary-500 to-primary-300 !text-white shadow shadow-primary-500 hover:drop-shadow-lg':
                          pathName.startsWith(navLink.link!),
                      },
                    )}
                  >
                    {navLink.Icon && <IconComponent size={'1.5rem'} />}
                    <span>{navLink.title}</span>
                  </Link>
                ) : (
                  <Link
                    href={
                      navLink.queryLink
                        ? navLink.link! + '?' + navLink.queryLink
                        : navLink.link!
                    }
                    className={cn(
                      'flex w-full items-center gap-4 rounded-lg p-3 transition-all hover:text-primary-500 sm:w-auto',
                      {
                        'bg-gradient-to-tr from-primary-500 to-primary-300 !text-white shadow shadow-primary-500 hover:drop-shadow-lg':
                          pathName === navLink.link,
                      },
                    )}
                  >
                    {navLink.Icon && <IconComponent size={'1.5rem'} />}
                    <span>{navLink.titleLink}</span>
                  </Link>
                )}
                {index < navBarLists.length - 1 && (
                  <span className="hidden h-10 w-[2px] flex-shrink-0 rounded-full bg-gray-300 md:block"></span>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className={cn('flex flex-wrap gap-4 px-7 py-3  sm:items-center')}>
          {[...Array(10)].map((element, index) => (
            <Placeholder.Graph
              key={index}
              active
              width={100}
              height={40}
              className="rounded"
            />
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
