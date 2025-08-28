'use client'
import IconMenu from '../images/icon/menu_24px.svg';
import IconClose from '../images/icon/close_24px.svg';
import ImageLogo from '../images/main-logo.svg';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from "next/navigation"
export default function TheHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = (e, isOpen) => {
    e.preventDefault();
    setIsMenuOpen(isOpen);
  }
  const links = [
    { href: "/instructions", label: "使用說明" },
    { href: "/charge", label: "收費方式" },
    { href: "/", label: "站點資訊" },
    { href: "/news", label: "最新消息" },
    { href: "/events", label: "活動專區" },
  ]
  return (
    <>
      <header className='border-b border-gray-200'>
        <div className='container pt-1'>
          <div className="px-4 md:px-0 flex justify-between items-center">
            <div className="flex items-center">
              <Link href="/">
                <Image src={ImageLogo}
                  alt='imageLogo'
                  className='h-[65px] w-[65px] md:h-[95px] md:w-[95px]'/>
              </Link>
              <ul className='hidden text-primary-100 text-lg lg:flex lg:items-center lg:ml-15'>
                { links.map(link => (
                  <li className='font-medium me-10'
                    key={link.href}>
                    <Link href={link.href}
                      className={`hover:text-primary transition
                      ${pathname === link.href ? 'text-primary' : ''}`}>
                      { link.label }
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="lg:hidden">
                { !isMenuOpen && (
                  <a href="#"
                    onClick={(e) => toggleMenu(e, true)}>
                    <Image src={IconMenu}
                      alt="iconMenu"
                    />
                  </a>
                )}
                { isMenuOpen && (
                  <a href="#"
                    onClick={(e) => toggleMenu(e, false)}>
                    <Image src={IconClose}
                      alt="iconMenu"
                    />
                  </a>
                )}
              </div>
              <button type="button"
                className='hidden lg:block py-[10px] px-6 text-light bg-primary rounded-[100px] cursor-pointer hover:bg-primary-100 transition'>
                登入
              </button>
            </div>
          </div>
        </div>
      </header>
      { isMenuOpen && (
        <div className="z-1000 lg:hidden bg-primary p-8 fixed top-[69px] start-0 bottom-0 end-0 md:top-[99px]">
          <ul className='text-light text-lg'>
            { links.map(link => (
              <li className='mb-8 font-medium'
                key={link.href}>
                <Link href={link.href}
                  className={`hover:text-primary-100 transition
                  ${pathname === link.href ? 'text-primary-100' : ''}`}>
                  { link.label }
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
