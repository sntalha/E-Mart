import React from 'react'
import { PageLayout } from '../components/PageLayout'
import phone from '../assets/icons/icons-phone.png'
import mail from '../assets/icons/icons-mail.png'
import { PrimaryButton } from '../components/PrimaryButton'

export const Contact = () => {
    return (
        <PageLayout>
            <div className='container my-5'>
                <div className="row m-5 p-5">
                    <div className="col-lg-4">
                        <div>
                            <img src={phone} alt="Phone Icon" srcset="" />
                            <span className='fw-bold ps-2'>Call to Us</span>
                            <p className='mt-2'>We are available 24/7, 7 days a week.</p>
                            <p>Phone: +8801611112222</p>
                        </div>
                        <div className='mt-5'>
                            <img src={mail} alt="Mail Icon" srcset="" />
                            <span className='fw-bold ps-2'>Write to Us</span>
                            <p className='mt-2'>Fill out our form and we will contact you within 24 hours.</p>
                            <p>Email: customer@exclusive.com</p>
                            <p>Email: support@exclusive.com</p>
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <form className="row g-3">
                            <div className="col-md-4">
                                <input type="text" className="form-control" placeholder="Your Name *" required style={{ background: '#f7f7f7', border: 'none', fontSize: 16 }} />
                            </div>
                            <div className="col-md-4">
                                <input type="email" className="form-control" placeholder="Your Email *" required style={{ background: '#f7f7f7', border: 'none', fontSize: 16 }} />
                            </div>
                            <div className="col-md-4">
                                <input type="text" className="form-control" placeholder="Your Phone *" required style={{ background: '#f7f7f7', border: 'none', fontSize: 16 }} />
                            </div>
                            <div className="col-12">
                                <textarea className="form-control" rows="6" placeholder="Your Massage" style={{ background: '#f7f7f7', border: 'none', fontSize: 16 }}></textarea>
                            </div>
                        </form>
                        <div style={{ width: 200, textAlign: "start", margin: "20px auto", marginRight: 0 }}>
                            <PrimaryButton>Send Message</PrimaryButton>
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    )
}
