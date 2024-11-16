import Carousel from "react-multi-carousel"
import "react-multi-carousel/lib/styles.css"
import BlurFade from "./ui/blur-fade"
import { Link } from "react-router-dom"

export default function ProductSlider() {



    // Slider Responsive
    const responsive = {

        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 4
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 1
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    }


    const products = [
        {
            id: 1,
            name: 'Basic Tee',
            href: '#',
            imageSrc: 'https://img.freepik.com/free-photo/brown-leather-slip-men-s-shoes-fashion_53876-101531.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '$35',
            color: 'Black',
        },

        {
            id: 1,
            name: 'Basic Tee',
            href: '#',
            imageSrc: 'https://img.freepik.com/free-photo/shot-black-leather-heels-decorated-with-leather-belt-isolated-white_181624-32608.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '$35',
            color: 'Black',
        },


        {
            id: 1,
            name: 'Basic Tee',
            href: '#',
            imageSrc: 'https://img.freepik.com/free-photo/black-fashion-gumshoes_144627-9653.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '$35',
            color: 'Black',
        },



        {
            id: 1,
            name: 'Basic Tee',
            href: '#',
            imageSrc: 'https://img.freepik.com/free-photo/green-tote-bag-with-rhombus-pattern-basic-apparel-shoot_53876-102257.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '$35',
            color: 'Black',
        },


        {
            id: 1,
            name: 'Basic Tee',
            href: '#',
            imageSrc: 'https://img.freepik.com/free-photo/woman-carrying-her-gray-leather-crossbody-bag_53876-125257.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: "Front of men's Basic Tee in black.",
            price: '$35',
            color: 'Black',
        },


    ]

    return (



        <>


            <section className="mx-auto max-w-7xl px-4 sm:px-4" data-aos="fade-up" data-aos-duration="600"> 

                <BlurFade delay={0.5} duration={0.5} blur="10px" inView>

                    <h2 className="text-4xl text-center font-bold tracking-tight text-gray-900">Customers also purchased</h2>

                    <Carousel removeArrowOnDeviceType={["tablet", "mobile"]} responsive={responsive} className="w-full py-10" data-aos="fade-up" data-aos-duration="600">

                        {products.map((product) => (
                            <Link to="/single"  className="group relative max-w-90 sm:me-7">
                            <div key={product.id} className="group relative max-w-90 sm:me-7">

                                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-[25rem]">
                                    <img
                                        alt={product.imageAlt}
                                        src={product.imageSrc}
                                        className="size-full object-cover object-center lg:size-full"
                                    />
                                </div>

                                <div className="mt-4 flex justify-between">
                                    <div>
                                        <h3 className="text-sm text-gray-700">
                                            <a href={product.href}>
                                                <span aria-hidden="true" className="absolute inset-0" />
                                                {product.name}
                                            </a>
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500">{product.color}</p>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">{product.price}</p>
                                </div>
                            </div>
                            </Link>

                        ))}

                    </Carousel>

                </BlurFade>

            </section>




        </>






    )





}
