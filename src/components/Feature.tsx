
import BlurFade from "./ui/blur-fade"
export default function Feature() {

    const features = [
        {
            icon: 'https://tailwindui.com/plus/img/ecommerce/icons/icon-shipping-simple.svg',
            title: 'Free shipping',
            description: "It's not actually free we just price it into the products. Someone's paying for it, and it's not us."
        },
        {
            icon: 'https://tailwindui.com/plus/img/ecommerce/icons/icon-warranty-simple.svg',
            title: 'Assured Quality',
            description: "We make sure every item is top-notch before it reaches you. After that, the quality is up to you to maintain."
        },
        {
            icon: 'https://tailwindui.com/plus/img/ecommerce/icons/icon-exchange-simple.svg',
            title: 'Exchanges',
            description: "If you don't like it, trade it to one of your friends for something of theirs. Don't send it here though."
        }
    ];


    return (




        <>

            <section className=" mx-auto max-w-7xl px-4 sm:px-4 sm:py-10 sm:pb-20 border-b ">

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>

                    <div className="bg-white p-8 text-center" data-aos="fade-up" data-aos-duration="600">

                        <h2 className="text-3xl font-bold mb-6">We Built Our Business On Customer Service</h2>

                        <div className="flex flex-col md:flex-row justify-center gap-12 pt-8">

                            {features.map((feature, index) => (
                                <div key={index} className="text-center max-w-xs" data-aos="fade-up" data-aos-duration="1000">
                                    <img src={feature.icon} loading="lazy" className="w-auto h-16 mx-auto" alt="" />
                                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </div>
                            ))}

                        </div>


                    </div>

                </BlurFade>

            </section>

        </>





    )





}
