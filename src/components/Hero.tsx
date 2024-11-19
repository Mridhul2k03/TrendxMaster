import RetroGrid from "./ui/retro-grid"
import BoxReveal from "./ui/box-reveal"


export default function Hero() {



    return (

        <>

            <div className="relative overflow-hidden bg-white">


                <RetroGrid angle={65} />

                <div className="pb-80 pt-8 sm:pb-40 sm:pt-24 lg:pb-48 lg:pt-40 ">

                    <div className="relative mx-auto max-w-7xl px-4 sm:static sm:px-6 lg:px-8">


                        <div className="sm:max-w-lg">

                            <BoxReveal boxColor={"#000"} duration={0.5}>
                                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                                    Unleash Your Unique Style
                                </h1>
                            </BoxReveal>

                            <BoxReveal boxColor={"#000"} duration={0.5}>
                                <p className="mt-4 text-xl text-gray-500 italic">
                                    Refresh your wardrobe with exclusive footwear and bags, blending modern trends and timeless appeal. Discover pieces with style and comfort
                                </p>
                            </BoxReveal>

                        </div>


                        <div>


                            <div className="mt-10">


                                {/* Decorative image grid */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none lg:absolute lg:inset-y-0 lg:mx-auto lg:w-full lg:max-w-7xl"
                                >
                                    <div className="absolute transform sm:left-1/2 sm:top-0 sm:translate-x-8 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-8">
                                        <div className="flex items-center space-x-6 lg:space-x-8">


                                            <div className="grid shrink-0 grid-cols-1 gap-y-6 lg:gap-y-8">

                                                <div className="h-64 w-44 overflow-hidden rounded-lg sm:opacity-0 lg:opacity-100">
                                                    <img
                                                        alt=""
                                                        // src="https://img.freepik.com/free-photo/woman-with-shopping-bags-making-purchases-mall_1303-29594.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid"
                                                        src="https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/de15ee81e8a74addb88dd02c122f9581_9366/Crazychaos_2000_Shoes_Black_IH0458_02_standard_hover.jpg"
                                                        className="size-full object-cover object-center"
                                                    />
                                                </div>


                                                <div className="h-64 w-44 overflow-hidden rounded-lg">
                                                    <img
                                                        alt=""
                                                        // src="https://img.freepik.com/free-photo/crop-man-with-bag-going-walk_23-2147932466.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid"
                                                        src="https://assets.woodlandworldwide.app/compressed/images/FGC0T8021831D/CAMEL/FGC0T8021831D_010_6.jpg"
                                                        className="size-full object-cover object-center"
                                                    />
                                                </div>


                                            </div>


                                            <div className="grid shrink-0 grid-cols-1 gap-y-6 lg:gap-y-8">


                                                <div className="h-64 w-44 overflow-hidden rounded-lg">
                                                    <img
                                                        alt=""
                                                        // src="https://img.freepik.com/free-photo/view-shoe-rack-stacking-pair-footwear_23-2150991549.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid"
                                                        src="https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/af2e4df7-947f-43bf-a3eb-53de8c753034/W+NIKE+ZOOM+VOMERO+ROAM.png"
                                                        className="size-full object-cover object-center"
                                                    />
                                                </div>


                                                <div className="h-64 w-44 overflow-hidden rounded-lg">
                                                    <img
                                                        alt=""
                                                        // src="https://img.freepik.com/free-photo/female-dress-sitting-with-her-hand-her-bag_181624-3305.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid"
                                                        src="https://imagescdn.reebok.in/img/app/product/3/39733380-15335882.jpg"
                                                        className="size-full object-cover object-center"
                                                    />
                                                </div>


                                                <div className="h-64 w-44 overflow-hidden rounded-lg">
                                                    <img
                                                        alt=""
                                                        // src="https://img.freepik.com/free-photo/close-up-person-wearing-futuristic-sneakers_23-2151005710.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid"
                                                        src="https://safaribags.com/cdn/shop/files/Wing-13_BP_N_Teal_03_800x.jpg?v=1707720963"
                                                        className="size-full object-cover object-center"
                                                    />
                                                </div>


                                            </div>



                                            <div className="grid shrink-0 grid-cols-1 gap-y-6 lg:gap-y-8">


                                                <div className="h-64 w-44 overflow-hidden rounded-lg">
                                                    <img
                                                        alt=""
                                                        // src="https://img.freepik.com/free-photo/vertical-closeup-shot-grey-brown-rucksack-ground-street_181624-22306.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid"
                                                        src="https://wildcraft.com/media/catalog/product/1/1/11_577_1.jpg"
                                                        className="size-full object-cover object-center"
                                                    />
                                                </div>


                                                <div className="h-64 w-44 overflow-hidden rounded-lg">
                                                    <img
                                                        alt=""
                                                        // src="https://img.freepik.com/free-photo/overhead-view-flowers-high-heels-crown-scarf-wedding-rings-table_23-2148187444.jpg?uid=R148571391&ga=GA1.1.784060219.1730799876&semt=ais_hybrid"
                                                        src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/399844/01/sv02/fnd/IND/fmt/png/PUMA-Court-Shatter-Low-Unisex-Sneakers"
                                                        className="size-full object-cover object-center"
                                                    />
                                                </div>

                                            </div>


                                        </div>
                                    </div>



                                </div>

                                <a
                                    href="#"
                                    className="relative z-10 inline-block rounded-md border border-black bg-gray-900 px-8 py-3 text-center font-medium text-white hover:bg-white hover:text-black transition ease-in-out duration-200"
                                >
                                    Shop Collections
                                </a>



                            </div>
                        </div>
                    </div>
                </div>
            </div>





        </>








    )






}
