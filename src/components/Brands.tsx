import Marquee from "./ui/marquee"
import BlurFade from "./ui/blur-fade"

export default function Brands() {


    const Brand = [


        { logo: "https://i.pinimg.com/originals/f2/38/3c/f2383cbb83ba83d58a2df873b502d501.png", name: "VKC" },

        { logo: "https://walkmart.walkaroo.in/Walkaroo/image/walkaroo-logo.png", name: "Walkaroo" },

        { logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Adidas_logo.png", name: "Adidas" },

        { logo: "/xpanialogo-2.png", name: "Xpania" },

        { logo: "https://vivianamalls.com/wp-content/uploads/2023/08/Wildcraft-Viviana-Mall-Thane-Mumbai.png", name: "WildCarft" },

        { logo: "https://www.centralvillageoutlet.com/storage/stores/logo/american.png", name: "American Tourister" },


    ]


    return (




        <>




            <section className="mx-auto max-w-7xl px-4 sm:px-4 py-20">

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>

                    <h2 className="text-4xl text-center font-bold tracking-tight text-gray-900 mb-8" data-aos="fade-up" data-aos-duration="600">Our Trusted Brands</h2>

                    <div className="relative flex h-[120px] w-full" data-aos="fade-up" data-aos-duration="1000">

                        <Marquee pauseOnHover className="[--duration:20s]">

                            {Brand.map((item, index) => (

                                <img key={index} src={item.logo} alt="logo" className="w-auto h-auto me-5" />


                            ))}

                        </Marquee>

                        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
                        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>

                    </div>


                </BlurFade>

            </section>





        </>






    )





}
