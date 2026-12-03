
import React from 'react'
import Card from './component/card'

const App = () => {

const jobOpenings = [
  {
    brandLogo: "google",
    company: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "amazon",
    company: "Amazon",
    datePosted: "5 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$65/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "meta",
    company: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "apple",
    company: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "netflix",
    company: "Netflix",
    datePosted: "3 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$75/hour",
    location: "Remote, India"
  },
  {
    brandLogo: "microsoft",
    company: "Microsoft",
    datePosted: "10 weeks ago",
    post: "C++ Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$48/hour",
    location: "Noida, India"
  },
  {
    brandLogo: "nvidia",
    company: "NVIDIA",
    datePosted: "4 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hour",
    location: "Pune, India"
  },
  {
    brandLogo: "adobe",
    company: "Adobe",
    datePosted: "6 days ago",
    post: "UI/UX Designer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Gurugram, India"
  },
  {
    brandLogo: "salesforce",
    company: "Salesforce",
    datePosted: "2 weeks ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "ibm",
    company: "IBM",
    datePosted: "10 weeks ago",
    post: "Data Analyst",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$30/hour",
    location: "Mumbai, India"
  }
];

  console.log(jobOpenings);

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, indx) {
        return <div key={indx}>
          <Card
            company={elem.company}
            datePosted={elem.datePosted}
            post={elem.post}
            tag1={elem.tag1}
            brandLogo={elem.brandLogo}
            pay={elem.pay}
            tag2={elem.tag2}
            location={elem.location}
          />
        </div>
      })}
    </div>
  )
}

export default App
