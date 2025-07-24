"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, HomeIcon, Phone, User } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const navigation = [
    { name: "Accueil", href: "/" },
    { name: "Nos biens", href: "/biens" },
    { name: "Contact", href: "/contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    // Vérifie si un utilisateur est connecté (admin ou locataire)
    const checkLogin = () => {
      const admin = localStorage.getItem("admin")
      const tenant = localStorage.getItem("tenant")
      setIsLoggedIn(!!admin || !!tenant)
    }
    checkLogin()
    window.addEventListener("storage", checkLogin)
    window.addEventListener("focus", checkLogin)
    return () => {
      window.removeEventListener("storage", checkLogin)
      window.removeEventListener("focus", checkLogin)
    }
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 border-b transition-all duration-500 ease-out",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-gray-200 shadow-lg"
          : "bg-white/95 backdrop-blur-sm border-gray-200",
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 group cursor-pointer transition-all duration-300 hover:opacity-80"
            aria-label="Retour à l'accueil"
          >
            <HomeIcon className="w-8 h-8 text-black transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" />
            <span className="text-xl font-light text-black transition-all duration-300 group-hover:text-gray-700">
              Suzanne Immobilier
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-black transition-all duration-300 font-medium relative group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            {!isLoggedIn && (
              <Button
                asChild
                variant="outline"
                className="hover:bg-black hover:text-white transition-all duration-300 bg-transparent btn-hover-lift btn-ripple"
              >
                <Link href="/connexion" className="group">
                  <User className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                  Connexion
                </Link>
              </Button>
            )}
            {isLoggedIn && (
              <Button
                variant="outline"
                className="hover:bg-red-50 hover:text-red-600 transition-all duration-300 bg-transparent btn-hover-lift btn-ripple"
                onClick={() => {
                  localStorage.removeItem("admin");
                  localStorage.removeItem("tenant");
                  window.location.href = "/";
                }}
              >
                Déconnexion
              </Button>
            )}
            <Button
              asChild
              className="bg-black hover:bg-gray-800 btn-hover-lift btn-ripple transition-all duration-300"
            >
              <Link href="/contact" className="group">
                <Phone className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                01 23 45 67 89
              </Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="md:hidden bg-transparent btn-hover-lift transition-all duration-300"
              >
                <Menu className={cn("h-6 w-6 transition-transform duration-300", isOpen && "rotate-90")} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] animate-slide-in-up">
              <div className="flex flex-col space-y-4 mt-8 animate-stagger">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium text-gray-700 hover:text-black transition-all duration-300 p-2 rounded-lg hover:bg-gray-100"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Button
                  asChild
                  variant="outline"
                  className="hover:bg-black hover:text-white mt-4 btn-hover-lift btn-ripple bg-transparent"
                >
                  <Link href="/connexion" onClick={() => setIsOpen(false)} className="group">
                    <User className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                    Connexion
                  </Link>
                </Button>
                <Button asChild className="bg-black hover:bg-gray-800 btn-hover-lift btn-ripple">
                  <Link href="/contact" onClick={() => setIsOpen(false)} className="group">
                    <Phone className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                    01 23 45 67 89
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
