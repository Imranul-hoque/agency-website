import { Sparkles } from "lucide-react"
import Link from "next/link"

const Logo = () => {
  return (
    <Link href={"/"} className="flex items-center gap-x-2">
        <Sparkles className="fill-pink-500 size-6 text-pink-500" />
        <div className="text-2xl -mt-0.5 font-bold bg-linear-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
            Zentro
        </div>
    </Link>
  )
}

export default Logo