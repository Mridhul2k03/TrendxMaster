import { Link } from "react-router-dom"


export default function Products() {



    const products = [
        {
            id: 1,
            name: 'Shoes',
            href: '#',
            price: '₹48',
            imageSrc: 'https://img.freepik.com/free-photo/brown-leather-slip-men-s-shoes-fashion_53876-101531.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Tall slender porcelain bottle with natural clay textured body and cork stopper.',
        },
        {
            id: 2,
            name: 'Shoes',
            href: '#',
            price: '₹35',
            imageSrc: 'https://img.freepik.com/free-photo/shoes-sand_23-2147647050.jpg?t=st=1731584207~exp=1731587807~hmac=2576ac6d08174074ee170eabf3e69f46a704e104fbe69c0b9c9a29f5130bdbc2&w=740',
            imageAlt: 'Olive drab green insulated bottle with flared screw lid and flat top.',
        },
        {
            id: 3,
            name: 'Sandals',
            href: '#',
            price: '₹89',
            imageSrc: 'https://img.freepik.com/free-photo/pink-flip-flop-sandals-isolated-white-background_1101-2000.jpg?t=st=1731584235~exp=1731587835~hmac=e8d28c915d753cc9735f6f1fcecd871a4bdcb436451f78c5be825b8dd49c348d&w=740',
            imageAlt: 'Person using a pen to cross a task off a productivity paper card.',
        },
        {
            id: 4,
            name: 'Boots',
            href: '#',
            price: '₹35',
            imageSrc: 'https://img.freepik.com/free-photo/two-lacing-clothing-foot-object_1172-454.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Hand holding black machined steel mechanical pencil with brass tip and top.',
        },
        {
            id: 5,
            name: 'Ladies Shoes',
            href: '#',
            price: '₹35',
            imageSrc: 'https://img.freepik.com/free-photo/high-heels-black-velvet_53876-102771.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Hand holding black machined steel mechanical pencil with brass tip and top.',
        },

        {
            id: 6,
            name: 'Ladies Shoes',
            href: '#',
            price: '₹35',
            imageSrc: 'https://img.freepik.com/free-photo/white-trainer-sneakers-unisex-footwear-fashion_53876-108038.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Hand holding black machined steel mechanical pencil with brass tip and top.',
        },
        {
            id: 7,
            name: 'Mens Shoes',
            href: '#',
            price: '₹35',
            imageSrc: 'https://img.freepik.com/free-vector/modern-sport-sneakers-blue-color-with-white-shoelaces-realistic-single-image-white-background-isolated-illustration_1284-31208.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Hand holding black machined steel mechanical pencil with brass tip and top.',
        },
        {
            id: 8,
            name: 'Mens Shoes',
            href: '#',
            price: '₹35',
            imageSrc: 'https://img.freepik.com/free-photo/skates-white-background-3d-illustration-high-resolution_1057-44843.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid',
            imageAlt: 'Hand holding black machined steel mechanical pencil with brass tip and top.',
        },
    ]


    return (



        <>

            <section className=" w-full px-4 sm:px-4 py-10">

                <div className="bg-white">

                    <h2 className="text-4xl text-center font-bold tracking-tight text-gray-900">Our Products</h2>

                    <div className="mx-auto w-full px-4 py-16 sm:px-6 sm:py-10 lg:max-w-7xl lg:px-8">
                        <h2 className="sr-only">Products</h2>



                        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                            {products.map((product) => (
                                <Link to={`/single`} className="group">
                                <a key={product.id} href={product.href} className="group">
                                    <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-h-8 xl:aspect-w-7">
                                        <img
                                            alt={product.imageAlt}
                                            src={product.imageSrc}
                                            className="size-full object-cover object-center group-hover:opacity-75"
                                        />
                                    </div>
                                    <h3 className="mt-4 text-sm text-gray-700">{product.name}</h3>
                                    <p className="mt-1 text-lg font-medium text-gray-900">{product.price}</p>
                                </a>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>


            </section>




        </>



    )





}
