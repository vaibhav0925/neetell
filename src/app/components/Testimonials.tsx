"use client"
import Image from "next/image"
import { useState } from "react"

const testimonial = [
  {
    "name": "Aarav Sharma",
    "imageSrc": "/01.webp",
    "college": "AIIMS Bhubaneswar (MBBS)",
    "feedback": "I was completely lost during the choice-filling round. This team analyzed my profile and guided me perfectly. I got my dream college in the first round itself!"
  },
  {
    "name": "Ananya Iyer",
    "imageSrc": "/02.webp",
    "college": "Madras Medical College (MBBS)",
    "feedback": "Their real-time SMS alerts during the state counseling rounds saved my year. I almost missed a crucial document deadline, but their support team called me to fix it."
  },
  {
    "name": "Rahul Verma",
    "imageSrc": "/04.webp",
    "college": "GSVM Medical College, Kanpur (MBBS)",
    "feedback": "With my borderline score, I didn't think a government seat was possible. Their precise cut-off prediction data helped me get a seat in the mop-up round."
  },
  {
    "name": "Sneha Reddy",
    "imageSrc": "/03.webp",
    "college": "Apollo Institute of Medical Sciences (MBBS)",
    "feedback": "Highly professional team! They simplified the complex state vs. All India Quota confusion for me and helped me manage the bank guarantees easily."
  },
  {
    "name": "Vikram Malhotra",
    "imageSrc": "/05.webp",
    "college": "Government Dental College, Mumbai (BDS)",
    "feedback": "Even though my score was low, they did not push me toward expensive private colleges. They respected my budget and guided me to the best dental seat possible."
  },
  {
    "name": "Dr. Rajesh Khanna",
    "imageSrc": "/06.webp",
    "college": "VMMC, New Delhi (MBBS)",
    "feedback": "Being a doctor, I knew the competition but the counseling rules change every year. Outsourcing the documentation and choice entry to these experts was the best decision."
  },
  {
    "name": "Meenakshi Joshi",
    "imageSrc": "/07.webp",
    "college": "KMC Manipal (MBBS)",
    "feedback": "We were worried about the high fees of private universities. The consultants provided an exact fee breakdown, hidden charges included, helping us plan our finances smoothly."
  },
  {
    "name": "Amit Choudhury",
    "imageSrc": "/01.webp",
    "college": "IPGMER, Kolkata (MBBS)",
    "feedback": "Their absolute honesty impressed me. They gave us a realistic picture right from day one and didn't make any fake promises about getting seats through management quotas."
  },
  {
    "name": "Kavitha Srinivasan",
    "imageSrc": "/08.webp",
    "college": "JSS Medical College, Mysore (MBBS)",
    "feedback": "The round-by-round strategy updates they shared on their premium dashboard kept us stress-free. Every rupee spent on this consultancy service was completely worth it."
  },
  {
    "name": "Gurnam Singh",
    "imageSrc": "/09.webp",
    "college": "Government Medical College, Patiala (MBBS)",
    "feedback": "Excellent guidance on domicile rules! We reside outside our home state, and their deep knowledge of regional eligibility rules got my daughter her rightful seat."
  }
]



const firstColumn = testimonial.slice(0, 3)
const secondColumn = testimonial.slice(3, 6)
const thirdColumn = testimonial.slice(6, 9)



export const Testimonials = () => {

  const [expanded, setExpanded] = useState(false);

    return <section className="py-16 px-4 mx-auto bg-background text-foreground">
        <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-sans font-bold tracking-wider text-brand-teal uppercase bg-brand-teal-soft px-3 py-1 rounded-full">
                Our Success Stories
            </span>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl font-bold text-brand-navy tracking-tight">
                Students Who Secured Their Dream Seat
            </h2>
            <p className="mt-3 font-sans text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
                Real stories from real students who got into their target medical colleges with our guidance.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex flex-col gap-6 mt-10 {/*[mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,_transparent)*/}]">
                  {firstColumn.map(({name, imageSrc, college, feedback}) => (
                      <div className="card">
                        <div>
                          <h3 className="card-name">
                            {name}
                          </h3>
                        </div>
                        <div >
                          <Image className="card-image" src={imageSrc} alt={name} height={180} width={140} style={{height:'auto'}}/>
                        </div>
                        <div>
                          <p className="card-college">
                            {college}
                          </p>
                          <p className={`card-feedback ${expanded ? "" : "collapsed"}`}>
                            {feedback}
                          </p>
                          <button
                            onClick={() => setExpanded(!expanded)}
                            className="mt-2 text-primary font-medium hover:underline"
                          >
                            {expanded ? "Show Less" : "Read More..."}
                          </button>
                        </div>
                      </div>
                  ))}
              </div>
              <div className="flex flex-col gap-6 mt-10 ">
                  {secondColumn.map(({name, imageSrc, college, feedback}) => (
                      <div className="card">
                        <div>
                          <h3 className="card-name">
                            {name}
                          </h3>
                        </div>
                        <div >
                          <Image className="card-image" src={imageSrc} alt={name} height={180} width={140} style={{height:'auto'}}/>
                        </div>
                        <div>
                          <p className="card-college">
                            {college}
                          </p>
                          <p className={`card-feedback ${expanded ? "" : "collapsed"}`}>
                            {feedback}
                          </p>
                          <button
                            onClick={() => setExpanded(!expanded)}
                            className="mt-2 text-primary font-medium hover:underline"
                          >
                            {expanded ? "Show Less" : "Read More..."}
                          </button>
                        </div>
                      </div>
                  ))}
              </div>
              <div className="flex flex-col gap-6 mt-10 {/*[mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,_transparent)*/}]">
                  {thirdColumn.map(({name, imageSrc, college, feedback}) => (
                      <div className="card">
                        <div>
                          <h3 className="card-name">
                            {name}
                          </h3>
                        </div>
                        <div >
                          <Image className="card-image" src={imageSrc} alt={name} height={180} width={140} style={{height:'auto'}}/>
                        </div>
                        <div>
                          <p className="card-college">
                            {college}
                          </p>
                          <p className={`card-feedback ${expanded ? "" : "collapsed"}`}>
                            {feedback}
                          </p>
                          <button
                            onClick={() => setExpanded(!expanded)}
                            className="mt-2 text-primary font-medium hover:text-brand-teal"
                          >
                            {expanded ? "Show Less" : "Read More..."}
                          </button>
                        </div>
                      </div>
                  ))}
              </div>
            </div>
        </div>
    </section>
}

