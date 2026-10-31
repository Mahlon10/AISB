import Image from 'next/image'
import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="AI in Small Business home">
      <Image
        src="/aisb.png"
        alt="AI in Small Business"
        width={120}
        height={40}
        className="h-11 w-auto"
        priority
      />
    </Link>
  )
}

