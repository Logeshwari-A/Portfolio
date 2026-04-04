import { Badge } from "@/components/ui/badge";

const AboutMe = () => {
    const servicesBedge = ["GitHub", "HTML5", "CSS", "CSS3", "JavaScript", "React", "React Native", "MongoDB", "Express.js", "Node.js", "REST", "JWT", "Figma to UI", "Agile", "Python", "Java", "SQL", "Bootstrap", "JDBC", "Google Firebase", "Git", "Microservices", "ML Algorithms (Basic)", "GCC", "MySQL", "Responsive Design"];
    return (
        <section>
            <div className="container">
                <div className="border-x border-primary/10 bg-[url('/images/about-me/about-me-bg.svg')] bg-cover bg-center bg-no-repeat">
                    <div className="flex flex-col gap-9 sm:gap-12 max-w-3xl mx-auto px-4 sm:px-7 py-11 md:py-20">
                        <div className="flex flex-col gap-4">
                            <p className="text-sm tracking-[2px] text-primary uppercase font-medium">About Me</p>
                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[32px]">Aspiring Frontend Developer with foundational skills in HTML5, CSS3, JavaScript, and React.js. Familiar with the <span className="bg-[linear-gradient(90deg,_rgba(243,202,77,0.4)_0%,_rgba(243,202,77,0.05)_100%)]">MERN Stack</span> and experienced in REST APIs, database and cloud deployment through <span className="border-b-2">educational and internship projects</span>. Enthusiastic about converting Figma designs into pixel perfect interfaces and keen on Agile collaboration. Driven to deliver quality user-centric solutions.</h2>
                        </div>
                        <div className="flex flex-col gap-4">
                            <p className="text-sm text-primary uppercase font-medium">Technical Skills</p>
                            <div className="flex flex-wrap gap-2 sm:gap-3">
                                {servicesBedge?.map((value, index) => {
                                    return (
                                        <Badge variant={"outline"} key={index} className="py-1.5 px-3 rounded-lg">
                                            <p className="text-xs sm:text-sm font-medium text-primary">{value}</p>
                                        </Badge>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AboutMe