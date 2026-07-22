import Image from "next/image"

export default function LogoTicker(){
    return <div className="py-8 md:py-12 bg-white">
        <div className="container">
            <div className="flex overflow-hidden [mask-image:linear_gradient(to_right, transparent, black, transparent)]">
                <div className="flex gap-24 flex-none">
                    <Image src="/Bhaarath.webp" alt="Bhaarath Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                    <Image src="/Kasturba.webp" alt="Kasturba Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                    <Image src="/Subharti.webp" alt="Subharti Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                    <Image src="/Symbiosis.webp" alt="Symbiosis Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                    <Image src="/Trichy_SRM.webp" alt="Trichy SRM Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                    <Image src="/DYPatil.webp" alt="DY Patil Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                    <Image src="/Heritage.webp" alt="Heritage Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                    <Image src="/A.J.Medical.webp" alt="A.J. Medical" width={40} height={32} style={{ height: 'auto' }} className="logo_ticker"/>
                </div>
            </div>
        </div>
    </div>
}