"use client"

import { useState } from "react"
import { pricing, currency } from "./data/pricing"

const features = [
  {
    title:"AI Insights",
    description:"Smart AI analytics for better decisions and productivity."
  },
  {
    title:"Security",
    description:"Enterprise-grade protection with advanced AI monitoring."
  },
  {
    title:"Smart Reports",
    description:"Generate reports automatically using intelligent systems."
  },
  {
    title:"Data Pipeline",
    description:"Automate data workflows and optimize processing."
  }
]

export default function Home(){

const [selectedCurrency,setSelectedCurrency]=useState("USD")
const [billing,setBilling]=useState("monthly")
const [openFeature,setOpenFeature]=useState<number | null>(0)

function calculate(value:number){

let amount=
value*
currency[
selectedCurrency as keyof typeof currency
]

if(billing==="annual"){
amount*=0.8
}

return amount.toFixed(2)

}

return(

<main className="min-h-screen bg-[#F7F3EC] text-black">

{/* NAVBAR */}

<nav className="
sticky
top-0
z-50
bg-black
text-white
px-8
py-5
flex
justify-between
items-center
shadow-lg
">

<h1 className="text-2xl font-bold tracking-widest">

AIFLOW

</h1>

<div className="space-x-8 hidden md:block">

<a
href="#features"
className="hover:text-gray-300 transition"
>
Features
</a>

<a
href="#pricing"
className="hover:text-gray-300 transition"
>
Pricing
</a>

<a
href="#contact"
className="hover:text-gray-300 transition"
>
Contact
</a>

</div>

</nav>



{/* HERO */}

<section className="
text-center
py-32
px-6
">

<div className="max-w-5xl mx-auto">

<p className="
inline-block
bg-black
text-white
px-4
py-2
rounded-full
text-sm
mb-6
">

AI Automation Platform

</p>

<h1 className="
text-6xl
md:text-7xl
font-extrabold
leading-tight
">

Transform Workflows
with Intelligent AI

</h1>

<p className="
mt-8
text-gray-700
text-xl
max-w-2xl
mx-auto
">

Automate business operations,
analyze data and scale productivity
using AI-powered solutions.

</p>

<div className="mt-10">

<button className="
bg-black
text-white
px-8
py-4
rounded-full
hover:scale-105
transition
shadow-xl
">

Get Started

</button>

<button className="
ml-4
border-2
border-black
px-8
py-4
rounded-full
hover:bg-black
hover:text-white
transition
">

Watch Demo

</button>

</div>

</div>

</section>




{/* FEATURES */}

<section
id="features"
className="px-10 py-20"
>

<h2 className="
text-4xl
font-bold
text-center
mb-12
">

Features

</h2>


<div className="space-y-5">

{features.map((item,index)=>(

<div
key={index}
className="
bg-white
rounded-3xl
shadow-lg
overflow-hidden
"
>

<button
className="
w-full
p-6
text-left
font-bold
flex
justify-between
items-center
text-xl
"

onClick={()=>
setOpenFeature(
openFeature===index
?
null
:
index
)
}

>

{item.title}

<span>

{openFeature===index ? "−" : "+"}

</span>

</button>


{openFeature===index && (

<div className="px-6 pb-6">

<p className="text-gray-600">

{item.description}

</p>

</div>

)}

</div>

))}

</div>

</section>




{/* PRICING */}

<section
id="pricing"
className="px-10 py-20"
>

<h2 className="
text-4xl
font-bold
text-center
mb-12
">

Pricing

</h2>


<div className="
flex
justify-center
gap-5
mb-10
flex-wrap
">

<select
className="
px-5
py-3
rounded-full
bg-black
text-white
"

onChange={(e)=>
setSelectedCurrency(
e.target.value
)
}

>

<option>USD</option>
<option>INR</option>
<option>EUR</option>

</select>



<button
className="
bg-white
px-6
py-3
rounded-full
shadow-lg
"

onClick={()=>
setBilling(
billing==="monthly"
?
"annual"
:
"monthly"
)
}

>

{billing}

</button>

</div>



<div className="
grid
grid-cols-1
md:grid-cols-3
gap-8
">

{Object.entries(pricing).map(
([name,data])=>(

<div
key={name}

className="
bg-black
text-white
rounded-3xl
p-10
hover:-translate-y-2
transition
shadow-xl
"
>

<h3 className="
text-2xl
font-bold
">

{name}

</h3>

<p className="
text-5xl
mt-8
font-bold
">

{calculate(data.base)}

</p>

<p className="
mt-3
text-gray-300
">

AI-powered solution

</p>

</div>

)

)}

</div>

</section>




{/* FOOTER */}

<footer
id="contact"
className="
bg-black
text-white
text-center
p-8
mt-20
"
>

<h2 className="text-xl font-bold">

AIFLOW

</h2>

<p className="mt-3 text-gray-400">

contact@aiflow.com

</p>

<p className="mt-3 text-gray-400">

© 2026 AIFlow. All rights reserved.

</p>

</footer>

</main>

)

}