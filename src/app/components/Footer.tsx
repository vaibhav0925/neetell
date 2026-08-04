import Image from "next/image"

export default function Footer(){
    return <footer className="bg-black text-[#BCBCBC] text-sm py-10 text-center">
        <div className="container">
            <div className="inline-flex relative before:content-[''] before:top-2 before:bottom-0 before:w-full before:blur before:bg-[linear-gradient(to_right,#F87BFF, #FB92CF, #FFDD9B, #C2F0B1, #2FD8FE)] before:absolute">
                <Image src="/logo.webp" alt="logo" height={150} width={120} style={{ height:'auto' }} className="relative"/>
            </div>
            <nav className="flex flex-col md:flex-row md: justify-center gap-4 mt-6">
                <a href="#">About</a>
                <a href="#">Features</a>
                <a href="#">Customers</a>
                <a href="#">Pricing</a>
                <a href="#">Help</a>
                <a href="#">Careers</a>
            </nav>
            <div className="flex justify-center gap-6 mt-6 ">
                <Image src="/youtube.webp" alt="youtube" height={30} width={40} style={{ height:'auto' }} />
                <link type="image/png" sizes="96x96" rel="icon" href=".../icons8-youtube-color-96.png"></link>
                <Image src="/instagram.webp" alt="youtube" height={30} width={30} style={{ height:'auto' }} />
                <Image src="/linkedin.webp" alt="youtube" height={30} width={30} style={{ height:'auto' }} />
                <Image src="/twitterx.webp" alt="x" height={30} width={30} style={{ height:'auto' }} />
            </div>
                <p className="mt-6">&copy; 2026 Your Company, Inc. All rights reserved.</p>
        </div>
    </footer>
}