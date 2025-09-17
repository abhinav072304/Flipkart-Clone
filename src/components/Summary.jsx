import React from "react";

const Summary = () => {
    const data = {
        "Most Searched For On Flipkart": [
            "iPhone 17 | iPhone Air | iPhone 17 Pro | iPhone 17 Pro Max | Upcoming Big Billion Days 2025 | Early Bird Offers Live Soon | Google Pixel 10 | Google Pixel 10 Pro | Google Pixel 10 Pro XL | Durga Puja Sale | Dussehra Sale | Infinix GT 30 5g+ | Samsung Galaxy Z Flip7 5G | REDMI Note 14 SE 5G | Nothing Phone 3 | vivo X200 Fe | Soundbars | Sony Soundbars | Airpods | JBL Soundbars | Urbn Power Banks | Boult Wireless Earphones | Bose Soundbars | Oneplus Wireless Earphones | vivo X Fold 5 | MOTOROLA Edge 60 5G | SAMSUNG Galaxy S25 Edge | MOTOROLA Razr 60 | CMF Phone 2 Pro | Google Pixel 9A | SAMSUNG F16 | Mobile | POCO M7 | Nothing Phone 3a | iPhone 16e | SAMSUNG Galaxy S25 Ultra | SAMSUNG Galaxy S25 Plus | SAMSUNG Galaxy S25 | iPhone 16 | iPhone 16 Plus | iPhone 16 Pro | iPhone 16 Pro Max | vivo V50 | OPPO Reno13 Pro | POCO x7 | realme 14 Pro Plus | REDMI Note 14 Pro+ 5G | OPPO Find x8 | Flipkart Exchange | Sell Old Phone | Nothing Phone 2a Plus | CMF by Nothing Phone 1 | Infinix Note 40 Pro 5G | iPhone 15 | Infinix Note 40 5G | iPhone 15 Plus | Motorola g04s | Vivo x 100 | OnePlus Nord CE 3 Lite 5G | SAMSUNG Flip5 | SAMSUNG Fold5 | Flipkart Axis Bank Super Elite Credit card | 5G Mobile Phones | Moto Edge 40 | Grievance Redressal | Help Centre | Track Orders | Manage Orders | Return Orders | Gift Cards Store | Flipkart Axis Bank Credit Card"
        ],
        "Mobiles": [
            "Infinix SMART 10 | OPPO Reno 14 Pro | Motorola g64 5G | OPPO Reno 12 | Motorola Edge 50 Fusion | REDMI 12 5G | REDMI Note 13 5G | Realme 12+ 5G | POCO C65 | Motorola G84 | Realme C53 | Infinix Smart 8 | Samsung Galaxy S23 5G | Samsung Galaxy S21 FE 5G Qualcomm | vivo V30 | Samsung Galaxy S24 5G | Samsung Galaxy S24+ 5G | SAMSUNG Galaxy S21 FE 5G | Infinix HOT 30i | Realme 10 Pro 5G | REDMI Note 12 Pro 5G | Motorola 5g Phone | Realme 5g Smartphone | Apple 5g Phone | Iqoo 5g Phones | Oneplus 5g Phones | Vivo 5g Phones | Oppo 5g Smart Phones | 4G Mobile | Nokia Mobile | Samsung Mobile | Oppo Mobile | Vivo Mobile | Apple Mobile"
            // ...
        ],
        "Cameras": [
            "GoPro Action Camera", "Nikon Camera", "Canon Camera", "Sony Camera",
            "Canon DSLR", "Nikon DSLR"
        ],
        "Laptops": [
            "Asus ROG Ally | MacBook Pro M2 | Premium Laptop | ASUS ROG Strix SCAR 16 (2023) Core i9 13th Gen | ASUS ROG Zephyrus M16 (2023) Core i9 13th Gen | ASUS Zenbook 14 OLED (2022) | Realme Book Prime Core i5 11th Gen | Microsoft Surface Go Pentium 128GB | Apple Laptops | Acer Laptops | Lenovo Laptops | Dell Laptops | Asus Laptops | HP Laptops | Gaming Laptops | 2 in 1 Laptops | Laptops | Dell latest laptops 2022 | HP latest laptops 2022 | Infinix INBook Y1 Plus | SAMSUNG Galaxy Book3 | 12th Gen Intel Core Laptops"
            // ...
        ],
        "TVs": [
            "TV | LG TV | Mi TV | Panasonic TV | OnePlus TVs | Iffalcon Tv | 32 Inch TV | 40 Inch TV | 43 Inch TV | 50 Inch TV | 55 Inch TV | 65 Inch TV | 75 Inch TV | LED TV | OLED TV | QLED TV"
        ],
        // You can continue for Clothing, Footwear, Groceries, Furniture, etc.

    };
    const categories = [
        {
            title: "LARGE APPLIANCES",
            items: [
                "Television",
                "Washing Machines",
                "Refrigerators",
                "Air Conditioners",
                "Coffee Machine",
                "Electric Cookers",
                "Electric Jug(Heater) / Travel Kettles",
                "Induction Cooktops",
                "Inverters / stabilizer",
                "Irons / Iron Box",
                "Mixer Grinder Juicer",
                "Wet Grinders",
                "French Press",
                "Milk/Coffee Frother",
                "Chimneys",
                "Microwave Ovens",
                "Vacuum Cleaners",
                "Water Purifier",
                "Fan",
            ],
        },
        {
            title: "CLOTHING",
            items: [
                "Sarees",
                "Men's Jeans",
                "Lehenga",
                "Tops",
                "Apron for Doctors",
                "Mens Footwear",
                "Sunglasses",
                "Bridal Blouse",
                "Men's Jackets",
                "Half saree blouse designs",
                "Shirts",
                "Cotton saree blouse designs",
                "Tshirts",
                "Dresses",
                "One piece",
                "Readymade saree",
                "Groom wedding sherwani",
                "Designer blouses",
                "Women's Haldi Dress",
                "Women's Mehndi Dress",
                "Lavender Saree",
                "Blouse Pant",
                "Blouse neck designs",
                "Mens Kurta",
                "Party Dresses",
                "Palazzo Suits",
                "Anarkali",
                "Gowns",
                "Cut out dress",
                "Salwar Suits",
                "Kurtis",
                "Designer Sarees",
                "Leggings",
                "Shorts",
                "Georgette Sarees",
                "Ethnic Wear",
                "uppada pattu sarees",
                "Blouse back design",
                "Jodhpuri pants",
            ],
        },
        {
            title: "FOOTWEAR",
            items: [
                "Adidas Shoes",
                "Reebok Shoes",
                "Nike Shoes",
                "Puma Shoes",
                "Boots",
                "Bata Shoes",
                "Crocs",
                "Woodland Shoes",
                "Skechers Shoes",
                "Sneakers",
                "Womens Boots",
                "Sports Shoes",
                "Loafers",
                "Sandals",
                "Lotto Sports Shoes",
                "Casual Shoes",
                "Womens Skechers Shoes",
            ],
        },
        {
            title: "GROCERIES",
            items: [
                "PhonePe Grocery Voucher",
                "Hand Wash",
                "Soap",
                "Cashew Nuts",
                "Sunflower Oil",
                "Eggs",
                "Toilet Cleaner",
                "Harpic Toilet Cleaner",
                "Dettol Soap",
                "Mustard Oil",
                "Biscuits",
                "Cheese",
                "Patanjali Atta",
                "Fortune Oil",
                "Aashirvaad Atta",
                "Tea",
            ],
        },
        {
            title: "BEST SELLING ON FLIPKART",
            items: [
                "Headphones",
                "Best Gas Geyser",
                "Kitchen Geyser",
                "Nutri Blenders",
                "Portable Air Cooler",
                "Best Air Cooler",
                "Bags",
                "Hitachi Refrigerator 3 Door",
                "Books",
                "Toys",
                "Candles",
                "Jewellery",
                "Helmets",
                "Wall Clocks",
                "Baby Food",
                "Rings",
                "Chocolates",
                "Cycles",
                "Calculators",
                "Lipsticks",
                "Mask",
                "Bangles",
                "Vertiv UPS",
                "Fastrack Watches",
                "Wallets",
                "Earrings",
                "Gold Coins",
                "Realme Pad Mini",
                "Handbags",
                "conekt SW2 Smartwatch",
                "Mivi DuoPods a350",
                "Speaker Cleaner",
            ],
        },
        {
            title: "FURNITURE",
            items: [
                "Furniture",
                "Sofas",
                "Beds",
                "Dining sets",
                "Wardrobes",
                "Mattresses",
                "TV Units",
                "Tables",
                "Chairs",
                "Shelves",
                "Bean Bags",
                "Office Chairs",
                "Computer Table",
                "Office Tables",
                "Red Sofa",
                "Wakefit Beds",
                "White Sofa",
                "Wakefit Mattress",
                "Green Sofa",
                "Black Sofa",
                "Brown Sofa",
            ],
        },
        {
            title: "BGMH",
            items: [
                "Car Accessories",
                "Bike Accessories",
                "Car Dashcams",
                "Vehicle Battery",
                "Engine Oil",
                "Car Air Fresheners",
                "Shampoo",
                "Whey Protein",
                "Homeopathy",
                "Cricket",
                "Cycles",
                "Footballs",
                "Treadmills",
                "Fitness Accessories",
                "Online Guitar",
                "Books Store",
                "Musical Instrument Store",
                "Energy Drinks",
                "Toys",
                "Milk Drink Mixes",
                "Protein Supplements",
            ],
        },
    ];

    return (
        <div className="w-full p-6">
            <h1 className=" font-extralight mb-4">Top Stories : Brand Directory</h1>

            {Object.keys(data).map((section, idx) => (
                <div key={idx} className="mb-6">
                    <h2 className="text-lg font-semibold mb-2">{section}</h2>
                    <div className="flex flex-wrap gap-2">
                        {data[section].map((item, i) => (
                            <span
                                key={i}
                                className="text-sm bg-gray-100 px-2 py-1 rounded hover:bg-gray-200 cursor-pointer transition"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

            ))}
            <div className="p-1 ">
                {categories.map((category, idx) => (
                    <div key={idx}>
                        <h2 className="font-extralight text-lg mb-2">{category.title}:</h2>
                        <div className="flex flex-wrap gap-2">
                            {category.items.map((item, i) => (
                                <span key={i} className="text-gray-700 hover:text-blue-600 cursor-pointer">
                                    {item}
                                    {i !== category.items.length - 1 && " |"}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className=" py-6 text-gray-700 leading-relaxed">
                {/* Heading */}
                <h1 className="text-xl font-medium mb-4">
                    Flipkart: The One-stop Shopping Destination
                </h1>

                {/* Paragraph */}
                <p className=" font-extralight mb-4">
                    E-commerce is revolutionizing the way we all shop in India. Why do you
                    want to hop from one store to another in search of the latest phone when
                    you can find it on the Internet in a single click? Not only mobiles.
                    Flipkart houses everything you can possibly imagine, from trending
                    electronics like laptops, tablets, smartphones, and mobile accessories
                    to in-vogue fashion staples like shoes, clothing and lifestyle
                    accessories; from modern furniture like sofa sets, dining tables, and
                    wardrobes to appliances that make your life easy like washing machines,
                    TVs, ACs, mixer grinders and other time-saving kitchen and small
                    appliances; from home furnishings like cushion covers, mattresses and
                    bedsheets to toys and musical instruments, we got them all covered. You
                    name it, and you can stay assured about finding them all here. For those
                    of you with erratic working hours, Flipkart is your best bet. Shop in
                    your PJs, at night or in the wee hours of the morning. This e-commerce
                    never shuts down.
                </p>

                <p className=" font-extralight mb-6">
                    What’s more, with our year-round shopping festivals and events, our
                    prices are irresistible. We’re sure you’ll find yourself picking up more
                    than what you had in mind. If you are wondering why you should shop from
                    Flipkart when there are multiple options available to you, well, the
                    below will answer your question.
                </p>

                {/* Flipkart Plus */}
                <h2 className="text-xl font-extralight mb-2">Flipkart Plus</h2>
                <p className=" font-extralight mb-4">
                    A world of limitless possibilities awaits you – Flipkart Plus was
                    kickstarted as a loyalty reward programme for all its regular customers
                    at zero subscription fee. All you need is 500 supercoins to be a part of
                    this service. For every 100 rupees spent on Flipkart order, Plus members
                    earn 4 supercoins & non-plus members earn 2 supercoins. Early access
                    during sales and shopping festivals, exchange offers and priority
                    customer service are the top benefits to a Flipkart Plus member. In
                    short, earn more when you shop more!
                </p>

                <p className=" font-extralightmb-4">
                    What’s more, you can even use the Flipkart supercoins for a number of
                    exciting services, like:
                </p>

                <ul className="list-disc font-extralight mb-6 pl-4">
                    <li>An annual Zomato Gold membership</li>
                    <li>An annual Hotstar Premium membership</li>
                    <li>6 months Gaana plus subscription</li>
                    <li>Rupees 550 instant discount on flights on ixigo</li>
                </ul>

                <p className="mb-6">
                    Check out{" "}
                    <a
                        href="https://www.flipkart.com/plus/all-offers"
                        className="text-blue-600 underline"
                    >
                        https://www.flipkart.com/plus/all-offers
                    </a>{" "}
                    for the entire list. Terms and conditions apply.
                </p>

                {/* Other sections */}
                <h2 className=" mb-2">No Cost EMI</h2>
                <p className="text-sm font-extralight mb-6">
                    In an attempt to make high-end products accessible to all, our No Cost
                    EMI plan enables you to shop with us under EMI, without shelling out any
                    processing fee. Applicable on select mobiles, laptops, large and small
                    appliances, furniture, electronics and watches, you can now shop without
                    burning a hole in your pocket. If you’ve been eyeing a product for a
                    long time, chances are it may be up for a no cost EMI. Take a look ASAP!
                    Terms and conditions apply.
                </p>

                <h2 className="text-xl font-semibold mb-2">EMI on Debit Cards</h2>
                <p className="mb-6 text-sm font-extralight">
                    Did you know debit card holders account for 79.38 crore in the country,
                    while there are only 3.14 crore credit card holders? After enabling EMI
                    on Credit Cards, in another attempt to make online shopping accessible
                    to everyone, Flipkart introduces EMI on Debit Cards, empowering you to
                    shop confidently with us without having to worry about pauses in monthly
                    cash flow. At present, we have partnered with Axis Bank, HDFC Bank,
                    State Bank of India and ICICI Bank for this facility. More power to all
                    our shoppers! Terms and conditions apply.
                </p>

                <h2 className="text-xl font-extralight mb-2">Mobile Exchange Offers</h2>
                <p className="mb-6 font-extralight">
                    Get an instant discount on the phone that you have been eyeing on.
                    Exchange your old mobile for a new one after the Flipkart experts
                    calculate the value of your old phone, provided it is in a working
                    condition without damage to the screen. If a phone is applicable for an
                    exchange offer, you will see the 'Buy with Exchange' option on the
                    product description of the phone. So, be smart, always opt for an
                    exchange wherever possible. Terms and conditions apply.
                </p>

                <h2 className="text-xl font-extralight mb-2">
                    What Can You Buy From Flipkart?
                </h2>

                <h3 className="text-xl font-extralight mb-2">Mobile Phones</h3>
                <p className="font-extralight">
                    From budget phones to state-of-the-art smartphones, we have a mobile for
                    everybody out there. Whether you’re looking for larger, fuller screens,
                    power-packed batteries, blazing-fast processors, beautification apps,
                    high-tech selfie cameras or just large internal space, we take care of
                    all the essentials. Shop from top brands in the country like Samsung,
                    Apple, Oppo, Xiaomi, Realme, Vivo, and Honor to name a few. Rest
                    assured, you’re buying from only the most reliable names in the market.
                    What’s more, with Flipkart’s Complete Mobile Protection Plan, you will
                    never again find the need to run around service centres. This plan
                    entails you to a number of post-purchase solutions, starting at as low
                    as Rupees 99 only! Broken screens, liquid damage to phone, hardware
                    issues and replacements {" "}
                </p>
            </div>
        </div>
    );



};

export default Summary;
