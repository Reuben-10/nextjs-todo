"use client"

import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ModeToggle } from './mode-toggle'
import { Button } from './ui/button'
import { useAuth } from './auth/AuthProvider'
import { Icon } from '@iconify/react'

const Navbar = () => {
    const { user, isAuthenticated, isLoading, signOut } = useAuth()
    const router = useRouter()

    const handleSignOut = async () => {
        try {
            await signOut()
            router.push('/auth')
            router.refresh()
        } catch (error) {
            console.error('Sign out error:', error)
        }
    }

    const handleSignIn = () => {
        router.push('/auth')
    }

    return (
        <nav className="h-[71px] flex px-3 items-center justify-between">
            {/* Logo */}
            <Link href="/" className='h-[47px] flex py-3 px-3 gap-2 hover:opacity-80 transition-opacity'>
                <img
                    src='/assets/quill_todo.svg'
                    alt="Todo List Logo"
                    className="w-[37px] h-[37px]"
                />
                <span className=' text-[24px] font-bold text-[#353644] dark:text-[#E5E6FF]'>ToDo List</span>
            </Link>

            {/* Right side - Auth & Theme Toggle */}
            <div className="flex items-center gap-3">
                {/* User Info & Auth Buttons */}
                {isLoading ? (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-[#A3A3B9] animate-pulse" />
                        <div className="w-16 h-4 bg-[#A3A3B9] rounded animate-pulse" />
                    </div>
                ) : isAuthenticated && user ? (
                    <div className="flex items-center gap-3">
                        {/* User Avatar & Name */}
                        <div className="flex items-center gap-2">
                            {user.image ? (
                                <img
                                    src={user.image}
                                    alt={user.name || "User avatar"}
                                    className="w-8 h-8 rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-8 h-8 rounded-full bg-[#44BBA4] dark:bg-[#59D1BA] flex items-center justify-center text-white font-semibold text-sm">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <span className="text-sm font-medium text-[#5B6097] dark:text-[#E5E6FF] hidden sm:block">
                                {user.name.split(' ')[0]}
                            </span>
                        </div>
                        
                        {/* Sign Out Button */}
                        <Button
                            onClick={handleSignOut}
                            variant="outline"
                            size="sm"
                            className="text-[#F2706D] border-[#F2706D] hover:bg-[#F2706D] hover:text-white dark:text-[#FF6B6B] dark:border-[#FF6B6B] dark:hover:bg-[#FF6B6B] transition-colors"
                        >
                            <Icon icon="mdi:logout" className="w-4 h-4 mr-1" />
                            <span className="hidden sm:inline">Sign Out</span>
                        </Button>
                    </div>
                ) : (
                    /* Sign In Button */
                    <Button
                        onClick={handleSignIn}
                        className="bg-[#44BBA4] hover:bg-[#3ba693] dark:bg-[#59D1BA] dark:hover:bg-[#4bc4a8] text-white transition-colors"
                        size="sm"
                    >
                        <Icon icon="mdi:login" className="w-4 h-4 mr-1" />
                        <span className="hidden sm:inline">Sign In</span>
                    </Button>
                )}

                {/* Theme Toggle */}
                <ModeToggle />
            </div>
        </nav>
    )
}

export default Navbar
