import tutoring from '/src/assets/tutoring.jpg'
import braids from '/src/assets/braids.jpg'
import photography from '/src/assets/photographer.jpg'
import flyerdesign from '/src/assets/flyerdesign.png'
import baker from '/src/assets/baker.jpg'
import nailartist from '/src/assets/nailartist.jpg'
import lashartist from '/src/assets/lashartistblack.png'
import photographer from '/src/assets/photographer.jpg'
import clothingbrand from '/src/assets/clothingbrand.jpg'
import makeupartist from '/src/assets/makeupartist.jpg'

export const heroText = {
title: 'Welcome to The Spelman Exchange',
subtitle: 'Learn about services provided by your fellow Spelman students'
}

export const categories = [
{ name: "Tutoring", icon: "👩🏾‍🏫", count: 15 },
{ name: "Hair & Beauty", icon: "💇🏾‍♀️", count: 12 },
{ name: "Graphic Design", icon: "🖼️", count: 8 },
{ name: "Photography", icon: "📸", count: 5 },
{ name: "Baked Goods", icon: "🍪", count: 11 },
{ name: "Nails", icon: "💅🏾", count: 7 },
{ name: "Lashes", icon: "👁️", count: 9 },
{ name: "Makeup", icon: "💄", count: 12 },
]

export const providers = [
    {
        id: 1,
        name: "Maya Johnson",
        service: "Math Tutoring",
        price: "$25/hour",
        category: "Tutoring",
        image: tutoring
    },
    {
        id: 2,
        name: "Zara Williams",
        service: "Hair Braiding",
        price: "$50",
        category: "Hair & Beauty",
        image: braids
    },
    {
        id: 3,
        name: "Janae Jackson",
        service: "Physics Tutoring",
        price: "$30",
        category: "Tutoring",
        image: tutoring
    },
    {    
        id: 4,
        name: "Mariah Thomas",
        service: "Headshot Services",
        price: "$75",
        category: "Photography",
        image: photography
    },
    {
        id: 5,
        name: "Rhiannon Cross",
        service: "Flyer Design",
        price: "$30",
        category: "Graphic Design",
        image: flyerdesign
    },
    {
        id: 6,
        name: "Celeste Fields",
        service: "Pastries",
        price: "$5",
        category: "Baked Goods",
        image: baker
    },
    {
        id: 7,
        name: "Neveah Evans",
        service: "Manicures",
        price: "$5",
        category: "Nails",
        image: nailartist
    },
    {
        id: 8,
        name: "Ronni Stephenson",
        service: "Lash Extensions",
        price: "$60",
        category: "Lashes",
        image: lashartist
    },
    {
        id: 9,
        name: "Destiny Moore",
        service: "Content Creation",
        price: "$90",
        category: "Videography",
        image: photographer
    },
    {
        id: 10,
        name: "Aaliyah McAdams",
        service: "Clothing Brand",
        price: "$90",
        category: "Clothing",
        image: clothingbrand
    },
    {
        id: 11,
        name: "Grace Hall",
        service: "Makeup Application",
        price: "$40",
        category: "Makeup",
        image: makeupartist
    },

]

console.log()