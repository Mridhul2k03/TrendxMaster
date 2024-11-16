import { useState } from 'react'
import {
    Dialog,
    DialogPanel,
    Disclosure,
    DisclosureButton,
    DisclosurePanel,
    Popover,
    PopoverButton,
    PopoverGroup,
    PopoverPanel,
} from '@headlessui/react'
import {
    Bars3Icon,
    XMarkIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Search, ShoppingBasket, ShoppingCart, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'




export default function Header() {


    // Mobile Nav Open and close state
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)


    // Cart Open and Close State
    // const [open, setOpen] = useState(false)



    const Footwear = [
        
        { name: 'Sandals', description: "Comfort beneath your feet, style with sandals.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/7438/7438693.png" },
        { name: 'Clogs', description: "Sturdy, stylish clogs for every step forward.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/1304/1304007.png" },
        { name: 'Formal Shoe', description: '"Elegance in every step with formal shoes."', href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/141/141616.png" },
        { name: 'Sports Shoe', description: "Push your limits with durable sports shoes.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/5144/5144570.png" },
        { name: 'School Editions ', description: "School editions: Smart, stylish, and ready to learn.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/4700/4700845.png" },

    ]

    const Bag = [
        
        { name: 'Handbag/ Shoulder Bag', description: "Carry confidence with every handbag you own.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/2956/2956820.png" },
        { name: 'Everyday Use Bags', description: "Everyday use bags: Practical, stylish, and reliable.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/4813/4813498.png" },
        { name: 'Formal and Business Bags ', description: "Formal and business bags: Professionalism with style.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/1063/1063376.png" },
        { name: 'Travel /Outdoor and Adventure Bags ', description: "Travel and adventure bags: Explore with ease.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/4684/4684725.png" },
        { name: 'Specialized Bags  ', description: "Specialized bags: Tailored for every unique need.", href: '/products', icon: "https://cdn-icons-png.flaticon.com/128/10694/10694456.png" },

    ]

    return (




        <>

            <header className="bg-white">

                <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">


                    <div className="flex lg:flex-1">
                        <a href="#" className="-m-1.5 p-1.5">
                            <span className="sr-only">Your Company</span>
                            <img
                                alt=""
                                src="/LOGO-01.png"
                                className="h-11  w-auto"
                            />
                        </a>
                    </div>


                    <div className="flex lg:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                        >
                            <span className="sr-only">Open main menu</span>
                            <Bars3Icon aria-hidden="true" className="size-6" />
                        </button>
                    </div>


                    <PopoverGroup className="hidden lg:flex lg:gap-x-12">


                        <Link to={'/'} className="text-sm/6 font-semibold text-gray-900">
                            Home
                        </Link>

                        <Popover className="relative">

                            <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900 border-none">
                                Footwears
                                <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                            </PopoverButton>

                            <PopoverPanel
                                transition
                                className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
                            >
                                <div className="p-4">
                                    {Footwear.map((item) => (
                                        <div
                                            key={item.name}
                                            className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"
                                        >
                                            <div className="flex size-12 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                                                <img loading='lazy' src={item.icon} className="size-12 text-gray-600 group-hover:text-indigo-600" />
                                            </div>

                                            <div className="flex-auto">
                                                <Link to={item.href} className="block font-semibold text-gray-900">
                                                    {item.name}
                                                    <span className="absolute inset-0" />
                                                </Link>
                                                <p className="mt-1 text-gray-600">{item.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>


                            </PopoverPanel>
                        </Popover>


                        <Popover className="relative">

                            <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900 border-none">
                                Bags
                                <ChevronDownIcon aria-hidden="true" className="size-5 flex-none text-gray-400" />
                            </PopoverButton>

                            <PopoverPanel
                                transition
                                className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
                            >
                                <div className="p-4">
                                    {Bag.map((item) => (
                                        <div
                                            key={item.name}
                                            className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"
                                        >
                                            <div className="flex size-12 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                                                <img loading='lazy' src={item.icon} className="size-12 text-gray-600 group-hover:text-indigo-600" />
                                            </div>

                                            <div className="flex-auto">
                                                <Link to={item.href} className="block font-semibold text-gray-900">
                                                    {item.name}
                                                    <span className="absolute inset-0" />
                                                </Link>
                                                <p className="mt-1 text-gray-600">{item.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>


                            </PopoverPanel>
                        </Popover>


                        <a href="#" className="text-sm/6 font-semibold text-gray-900">
                            Contact Us
                        </a>


                    </PopoverGroup>


                    <div className="hidden lg:flex lg:flex-1 lg:justify-end items-center">

                        <a href="#" className="text-sm/6 font-semibold text-gray-900 me-7">

                            <Search size={22} />

                        </a>

                        <a href="#" className="text-sm/6 font-semibold text-gray-900 me-7">

                            <ShoppingCart size={22} />

                        </a>


                        <a href="#" className="text-sm/6 font-semibold text-gray-900 me-7">


                            <ShoppingBasket size={22} />


                        </a>

                        <a href="#" className="text-sm/6 font-semibold text-gray-900">

                            <UserRound size={22} />

                        </a>

                    </div>


                </nav>


                {/* Mobile menu */}
                <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
                    <div className="fixed inset-0 z-10" />
                    <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                        <div className="flex items-center justify-between">
                            <a href="#" className="-m-1.5 p-1.5">
                                <span className="sr-only">Your Company</span>
                                <img
                                    alt=""
                                    src="/LOGO-01.png"
                                    className="h-8 w-auto"
                                />
                            </a>
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(false)}
                                className="-m-2.5 rounded-md p-2.5 text-gray-700"
                            >
                                <span className="sr-only">Close menu</span>
                                <XMarkIcon aria-hidden="true" className="size-6" />
                            </button>
                        </div>
                        <div className="mt-6 flow-root">
                            <div className="-my-6 divide-y divide-gray-500/10">
                                <div className="space-y-2 py-6">
                                    <Disclosure as="div" className="-mx-3">
                                        <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                                            Footwears
                                            <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-[open]:rotate-180" />
                                        </DisclosureButton>
                                        <DisclosurePanel className="mt-2 space-y-2">
                                            {[...Footwear].map((item) => (
                                                <DisclosureButton
                                                    key={item.name}
                                                    as="a"
                                                    href={item.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="block rounded-lg py-2 pl-6 pr-3 text-sm/7 font-semibold text-gray-900 hover:bg-gray-50"
                                                >
                                                    {item.name}
                                                </DisclosureButton>
                                            ))}
                                        </DisclosurePanel>
                                    </Disclosure>

                                    <Disclosure as="div" className="-mx-3">
                                        <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                                            Bags
                                            <ChevronDownIcon aria-hidden="true" className="size-5 flex-none group-data-[open]:rotate-180" />
                                        </DisclosureButton>
                                        <DisclosurePanel className="mt-2 space-y-2">
                                            {[...Bag].map((item) => (
                                                <DisclosureButton
                                                    key={item.name}
                                                    as="a"
                                                    href={item.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="block rounded-lg py-2 pl-6 pr-3 text-sm/7 font-semibold text-gray-900 hover:bg-gray-50"
                                                >
                                                    {item.name}
                                                </DisclosureButton>
                                            ))}
                                        </DisclosurePanel>
                                    </Disclosure>

                                    <a
                                        href="#"
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                                    >
                                        Contact Us
                                    </a>
                                </div>


                                <div className="py-6 grid gird-cols-4 gap-y-5">


                                    <a href="#" className="text-sm/6 font-semibold text-gray-900 me-7 flex" onClick={() => setMobileMenuOpen(false)}>

                                        Search<Search size={22} />

                                    </a>

                                    <a href="#" className="text-sm/6 font-semibold text-gray-900 me-7 flex" onClick={() => {setMobileMenuOpen(false) }}>

                                        Cart <ShoppingCart size={22} />

                                    </a>


                                    <a href="#" className="text-sm/6 font-semibold text-gray-900 me-7 flex" onClick={() => setMobileMenuOpen(false)}>


                                        Orders <ShoppingBasket size={22} />


                                    </a>

                                    <a href="#" className="text-sm/6 font-semibold text-gray-900 flex" onClick={() => setMobileMenuOpen(false)}>

                                        Login <UserRound size={22} />

                                    </a>
                                </div>
                            </div>
                        </div>
                    </DialogPanel>
                </Dialog>


                {/* <Cart open={open} setOpen={setOpen} /> */}

            </header>

        </>








    )






}
