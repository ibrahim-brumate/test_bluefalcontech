"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { shouldAnimate } from "@/lib/is-dev"
import { Gift, Award, Star, Zap, ChevronRight, CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { useWalletSession } from "@/hooks/use-wallet-session"
import { useAppSelector } from "@/redux/hooks"
import { useToast } from "@/hooks/use-toast"
import {
    claimDailyLogin,
    fetchDailyLoginStatus,
} from "@/services/dailyLoginRewardService"
import type { DailyLoginStatus } from "@/lib/rewards/daily-login"

gsap.registerPlugin(ScrollTrigger)

const rewards = [
    {
        id: "daily-login",
        title: "Daily Login Bonus",
        description: "Earn 50 XP daily just for checking in.",
        icon: <Gift className="w-8 h-8 text-purple-400" />,
        color: "from-purple-500/20 to-indigo-500/20",
        border: "group-hover:border-purple-500/50",
    },
    {
        id: "trading-milestones",
        title: "Trading Milestones",
        description: "Unlock exclusive badges by reaching trade volume goals.",
        icon: <Award className="w-8 h-8 text-blue-400" />,
        color: "from-blue-500/20 to-cyan-500/20",
        border: "group-hover:border-blue-500/50",
    },
    {
        id: "community-quests",
        title: "Community Quests",
        description: "Participate in governance and events to win tokens.",
        icon: <Star className="w-8 h-8 text-yellow-400" />,
        color: "from-yellow-500/20 to-orange-500/20",
        border: "group-hover:border-yellow-500/50",
    },
    {
        id: "membership-program",
        title: "Membership Program",
        description: "Unlock exclusive benefits as your membership grows.",
        icon: <Zap className="w-8 h-8 text-pink-400" />,
        color: "from-pink-500/20 to-rose-500/20",
        border: "group-hover:border-pink-500/50",
    },
]

export default function RewardsSection() {
    const sectionRef = useRef<HTMLElement>(null)
    const cardsRef = useRef<HTMLDivElement>(null)
    const router = useRouter()
    const { isAuthenticated, user } = useWalletSession()
    const token = useAppSelector((state) => state.userAuth.token)
    const { toast } = useToast()
    const [dialogOpen, setDialogOpen] = useState(false)
    const [status, setStatus] = useState<DailyLoginStatus | null>(null)
    const [loading, setLoading] = useState(false)
    const [claiming, setClaiming] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const rewardSession =
        token && user?._id ? { token, userId: user._id } : null

    const openDailyLogin = async () => {
        if (!isAuthenticated || !rewardSession) {
            router.push("/user/login?redirect=%2F%23rewards")
            return
        }

        setDialogOpen(true)
        setLoading(true)
        setError(null)
        try {
            setStatus(await fetchDailyLoginStatus(rewardSession))
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not load reward status")
        } finally {
            setLoading(false)
        }
    }

    const handleClaim = async () => {
        if (!rewardSession) return
        setClaiming(true)
        setError(null)
        try {
            const result = await claimDailyLogin(rewardSession)
            setStatus((current) => current ? {
                ...current,
                eligible: false,
                lastClaimDate: new Date().toISOString().slice(0, 10),
            } : current)
            toast({ title: result.message, description: `You earned ${result.rewardAmount} XP.` })
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not claim reward")
        } finally {
            setClaiming(false)
        }
    }

    useEffect(() => {
        if (!shouldAnimate) return

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".reward-card",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                }
            )

            gsap.fromTo(
                ".reward-header",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    },
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="rewards" ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-purple-900/10 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-blue-900/10 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16 reward-header">
                    <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
                        Unlock <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Premium Rewards</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Level up your Web3 journey. Complete quests, trade assets, and earn exclusive perks in the Zelario ecosystem.
                    </p>
                </div>

                <div ref={cardsRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {rewards.map((reward) => (
                        <Card
                            key={reward.id}
                            role={reward.id === "daily-login" ? "button" : undefined}
                            tabIndex={reward.id === "daily-login" ? 0 : undefined}
                            aria-label={reward.id === "daily-login" ? "View daily login bonus" : undefined}
                            onClick={reward.id === "daily-login" ? openDailyLogin : undefined}
                            onKeyDown={reward.id === "daily-login" ? (event) => {
                                if (event.key === "Enter" || event.key === " ") {
                                    event.preventDefault()
                                    void openDailyLogin()
                                }
                            } : undefined}
                            className={`reward-card group bg-gray-900/50 backdrop-blur-sm border-gray-800 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl ${reward.border} ${reward.id === "daily-login" ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400" : ""}`}
                        >
                            <CardContent className="p-6 h-full flex flex-col items-center text-center relative overflow-hidden">
                                <div className={`absolute inset-0 bg-gradient-to-br ${reward.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                <div className="relative z-10 bg-gray-900 p-4 rounded-full mb-6 group-hover:bg-gray-800 transition-colors">
                                    {reward.icon}
                                </div>

                                <h3 className="relative z-10 text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300">
                                    {reward.title}
                                </h3>

                                <p className="relative z-10 text-gray-400 text-sm leading-relaxed">
                                    {reward.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center reward-header opacity-0">
                    <Button
                        size="lg"
                        className="group bg-white text-black hover:bg-gray-200 font-semibold px-8 py-6 rounded-full text-lg"
                    >
                        Start Earning
                        <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>
            </div>

            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="border-purple-500/30 bg-gray-950 text-white sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-xl">
                            <Gift className="h-6 w-6 text-purple-400" />
                            Daily Login Bonus
                        </DialogTitle>
                        <DialogDescription className="text-gray-400">
                            Check in once per UTC day to earn XP.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="py-5 text-center">
                        {loading ? (
                            <Loader2 className="mx-auto h-9 w-9 animate-spin text-purple-400" />
                        ) : error ? (
                            <p className="text-sm text-red-400">{error}</p>
                        ) : status?.eligible ? (
                            <>
                                <p className="text-5xl font-bold text-purple-300">+{status.rewardAmount}</p>
                                <p className="mt-2 text-sm text-gray-400">XP available today</p>
                                <Button
                                    onClick={handleClaim}
                                    disabled={claiming}
                                    className="mt-6 w-full bg-purple-600 text-white hover:bg-purple-500"
                                >
                                    {claiming && <Loader2 className="animate-spin" />}
                                    {claiming ? "Claiming..." : "Claim reward"}
                                </Button>
                            </>
                        ) : status ? (
                            <div className="flex flex-col items-center">
                                <CheckCircle2 className="h-12 w-12 text-green-400" />
                                <p className="mt-3 text-lg font-semibold">Reward claimed today</p>
                                <p className="mt-1 text-sm text-gray-400">
                                    Come back tomorrow for another {status.rewardAmount} XP.
                                </p>
                            </div>
                        ) : null}
                    </div>
                </DialogContent>
            </Dialog>
        </section>
    )
}
