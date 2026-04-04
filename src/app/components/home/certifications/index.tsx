"use client";
import { useEffect, useState } from "react";

const Certifications = () => {
    const [certificationData, setCertificationData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/page-data')
                if (!res.ok) throw new Error('Failed to fetch')
                const data = await res.json()
                setCertificationData(data?.certifications)
            } catch (error) {
                console.error('Error fetching certifications:', error)
            }
        }

        fetchData()
    }, [])

    return (
        <section>
            <div className="container">
                <div className="border-x border-primary/10">
                    <div className="flex flex-col max-w-3xl mx-auto py-10 px-4 sm:px-7">
                        <div className="flex flex-col xs:flex-row gap-5 items-center justify-between">
                            <p className="text-sm tracking-[2px] text-primary uppercase font-medium">Certifications & Accomplishments</p>
                        </div>
                    </div>
                    <div className="border-t border-primary/10">
                        <div className="flex flex-col max-w-3xl mx-auto px-4 sm:px-7 py-9 md:py-16 ">
                            {certificationData?.map((value: any, index: any) => {
                                return (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 border-dashed border-b border-primary/10 last:border-b-0 py-4 first:pt-0 last:pb-0"
                                    >
                                        <span className="text-primary font-bold">•</span>
                                        <p className="text-base font-normal text-secondary">{value}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Certifications
