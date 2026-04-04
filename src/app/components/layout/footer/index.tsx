import Link from "next/link"

const Footer = () => {
    return (
        <footer className="-translate-y-[1px] bg-white border-t border-primary/10">
            <div className="container">
                <div className="border-x border-primary/10">
                    <div className="max-w-3xl mx-auto flex flex-col gap-6 px-4 sm:px-7 py-9 md:py-16">
                        <div className="flex flex-col gap-3">
                            <h3>Get in touch</h3>
                            <div className="flex flex-col gap-2">
                                <p>Email: <Link href="mailto:logeshwaria.edu@gmail.com" className="text-primary hover:underline">logeshwaria.edu@gmail.com</Link></p>
                                <p>Phone: <Link href="tel:+916383552566" className="text-primary hover:underline">+91 6383552566</Link></p>
                                <p>Location: Coimbatore, Tamil Nadu</p>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <h4>Follow me</h4>
                            <div className="flex gap-4">
                                <Link href="https://www.linkedin.com/in/logeshwari-a-836710272" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</Link>
                                <Link href="https://github.com/Logeshwari-A" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub</Link>
                                <Link href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Instagram</Link>
                            </div>
                        </div>
                        <div className="border-t border-primary/10 pt-4">
                            <p className="text-sm">2026 © All rights reserved · Built with care</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer