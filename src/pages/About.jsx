import React from 'react'
import { PageLayout } from '../components/PageLayout'
import portrait from '../assets/images/aboutPortrait.png'
import s1 from '../assets/icons/s1.png'
import s2 from '../assets/icons/s2.png'
import s3 from '../assets/icons/s3.png'
import s4 from '../assets/icons/s4.png'
import s5 from '../assets/icons/s5.png'
import s6 from '../assets/icons/s6.png'
import { ServiceCard } from '../components/ServiceCard'
import { ProfileSlider } from '../components/ProfileSlider'

export const About = () => {
    return (
        <PageLayout>
            <div className='container py-5'>
                <div className="row">
                    <div className="col-lg-6 justify-content-center d-flex flex-column p-5">
                        <h1>Our Story</h1>
                        <p>Launched in 2015, Exclusive is South Asia’s premier online shopping marketplace with an active presence in Bangladesh. Supported by a wide range of tailored marketing, data, and service solutions, Exclusive has 10,500 sellers and 300 brands and serves 3 millions customers across the region. </p>
                        <p>Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assortment in categories ranging from consumer electronics to fashion.</p>
                    </div>
                    <div className="col-lg-6">
                        <img src={portrait} alt="About Us" className="img-fluid" />
                    </div>
                    <div className='d-flex flex-wrap justify-content-center justify-content-md-between gap-3 mb-5 mt-5 pt-3'>
                        <ServiceCard props={{ image: s4, title: "10.5K", description: "Sellers Active at our Site" }} />
                        <ServiceCard props={{ image: s5, title: "33K", description: "Monthly Product Sale" }} />
                        <ServiceCard props={{ image: s6, title: "45.5K", description: "Customer Active at our Site" }} />
                        <ServiceCard props={{ image: s5, title: "25K", description: "Annual Gross Sale at our Site" }} />
                    </div>
                    <div className='mt-5 mb-5'>
                        <ProfileSlider></ProfileSlider>
                    </div>
                    <div className='d-flex flex-wrap justify-content-center justify-content-md-between gap-3 ps-5 pe-5 mb-5 mt-5'>
                        <ServiceCard props={{ image: s1, title: "Free And Fast Delivery", description: "Free delivery for all orders over $140" }} />
                        <ServiceCard props={{ image: s2, title: "24/7 Customer Service", description: "Friendly 24/7 customer support" }} />
                        <ServiceCard props={{ image: s3, title: "Money Back Guarantee", description: "We return money within 30 days" }} />
                    </div>
                </div>
            </div>
        </PageLayout>
    )
}
