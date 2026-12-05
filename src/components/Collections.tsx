import BlurFade from "./ui/blur-fade"
import { Link } from "react-router-dom"
export default function Collections() {

    const callouts = [
        {
            name: 'Shoes',
            description: 'Blend style and function for every occasion.',
            imageSrc: 'https://img.freepik.com/free-photo/crop-legs-businessman-near-road_23-2147932400.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Blend style and function for every occasion',
            href: '/products',
        },
        {
            name: 'Bags',
            description: 'Complete your look with our essential bags',
            imageSrc: 'https://img.freepik.com/free-photo/flat-lay-desk-concept-wooden-table_23-2148459662.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Wood table with porcelain mug, leather journal, brass pen, leather key ring, and a houseplant',
            href: '/products',
        },
        {
            name: 'Footweare',
            description: 'Step up your style with our essential footwear',
            imageSrc: 'https://img.freepik.com/free-photo/man-jeans-with-cardboard-bouquet-flowers_114579-2389.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Collection of four insulated travel bottles on wooden shelf.',
            href: '/products',
        },
    ]

    return (

        

        <>


            <div className="bg-white">

                <BlurFade delay={0.5} duration={0.5} blur="10px"  inView>

                    <div className="mx-auto max-w-7xl px-4 sm:px-4">

                        <div className="mx-auto max-w-2xl py-16 sm:py-24 lg:max-w-none lg:py-32">
                            <h2 className="text-3xl font-bold text-gray-900">Shop By Collections</h2>

                            <div className="mt-6 space-y-12 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:space-y-0">
                                {callouts.map((callout) => (
                                    <div key={callout.name} className="group relative" data-aos="fade-up" data-aos-duration="600">
                                        <div className="relative h-80 w-full overflow-hidden rounded-lg bg-white sm:aspect-h-1 sm:aspect-w-2 lg:aspect-h-1 lg:aspect-w-1 group-hover:opacity-75 sm:h-70">
                                            <img alt={callout.imageAlt} src={callout.imageSrc} className="size-full object-cover object-center" />
                                        </div>
                                        <h3 className="mt-6 text-sm text-gray-500">
                                            <Link to={callout.href}>
                                                <span className="absolute inset-0" />
                                                {callout.name}
                                            </Link>
                                        </h3>
                                        <p className="text-base font-semibold text-gray-900">{callout.description}</p>
                                    </div>
                                ))}
                            </div>


                        </div>

                    </div>

                </BlurFade>

            </div>






        </>


    )





}
