import { Link } from "react-router-dom"

export default function Footer() {



    const footerNavs = [
        {
            label: "Footwears",
            items: [
                {
                    href: '/products',
                    name: 'Sandals'
                },
                {
                    href: '/products',
                    name: 'Clogs'
                },
                {
                    href: '/products',
                    name: 'Formal Shoe'
                },
                {
                    href: '/products',
                    name: 'Sports Shoe'
                },
                {
                    href: '/products',
                    name: 'School Editions '
                },
            ],
        },
        {
            label: "Bags",
            items: [
                {
                    href: '/products',
                    name: 'Handbag/ Shoulder Bag'
                },
                {
                    href: '/products',
                    name: 'Everyday Use Bags'
                },
                {
                    href: '/products',
                    name: 'Formal and Business Bags'
                },
                {
                    href: '/products',
                    name: 'Travel /Outdoor and Adventure Bags'
                },
                {
                    href: '/products',
                    name: 'Specialized Bags'
                },
            ]
        },
        {
            label: "About",
            items: [
                {
                    href: '/termsandconditions',
                    name: 'Terms'
                },
                {
                    href: '/refundpolicy',
                    name: 'Refund'
                },
                {
                    href: '/privacypolicy',
                    name: 'Privacy'
                },
                {
                    href: 'javascript:void()',
                    name: 'About US'
                },
            ]
        },
        {
            label: "Contact",
            items: [
                {
                    href: 'javascript:void()',
                    name: 'Kadeeja Mall, Khadeeja Mall,Pulikkal, Kerala 673637  '
                },
                {
                    href: 'javascript:void()',
                    name: 'Phone: 094960 60991'
                },
                {
                    href: 'javascript:void()',
                    name: 'customercare@trendxfachion.com '
                },
            ],
        }
    ]


    return (



        <>



            <footer className="pt-10">

                <div className="max-w-screen-xl mx-auto px-4 md:px-8">

                    <div className="justify-between items-center gap-12 md:flex">


                        <div className="flex-1 max-w-lg">
                            <h3 className="text-2xl font-bold">
                                Complete your look with our essential bags and shoes
                            </h3>
                        </div>


                        <div className="block sm:flex mt-6 md:mt-0 sm:justify-center sm:items-end">

                            <img src="/LOGO-01.png" className="h-12  w-auto" loading="lazy" alt="img" />


                        </div>


                    </div>


                    <div className="flex-1 mt-16 space-y-6 justify-between sm:flex md:space-y-0">
                        {
                            footerNavs.map((item, idx) => (
                                <ul
                                    className="space-y-4 text-gray-600"
                                    key={idx}
                                >
                                    <h4 className="text-gray-800 font-semibold sm:pb-2">
                                        {item.label}
                                    </h4>
                                    {
                                        item.items.map(((el, idx) => (
                                            <li key={idx}>
                                                <Link
                                                    to={el.href}
                                                    className="hover:text-gray-800 duration-150"

                                                >
                                                    {el.name}
                                                </Link>
                                            </li>
                                        )))
                                    }
                                </ul>
                            ))
                        }
                    </div>


                    <div className="mt-10 py-6 sm:pb-2 sm:py-10 border-t items-center justify-between sm:flex">

                        <p className="text-gray-600 text-center">© 2024 Trend X All rights reserved.</p>





                        <div className="flex sm:flex-row flex-col items-center gap-x-6 text-gray-400 mt-3 sm:mt-0">

                            <Link to={'/termsandconditions'}>

                                <p className="text-gray-600 font-medium hover:text-red-500">Terms & Conditions</p>

                            </Link>

                            {/* <p>|</p> */}

                            <Link to={'/privacypolicy'}>

                                <p className="text-gray-600 font-medium hover:text-red-500 mt-2 sm:mt-0">Privacy Policy</p>

                            </Link>

                            {/* <p>|</p> */}

                            <Link to={'/refundpolicy'}>

                                <p className="text-gray-600 font-medium hover:text-red-500 mt-2 sm:mt-0">Refund Policy</p>

                            </Link>

                        </div>



                    </div>

                    <div className="sm:max-w-44 w-full flex justify-center">

                        <a href="https://exmedia.in" target="_blank">

                            <p className="text-gray-600 font-semibold hover:text-pink-700 sm:mt-0 pb-8 text-center sm:text-start ">Powerd By ExMedia</p>

                        </a>

                    </div>




                </div>


            </footer>



        </>






    )






}
