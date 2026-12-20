import React from "react";
import { Helmet } from "react-helmet-async";
import Carousel from '../components/crousels/Carousel'
import AboutUniversity from "../components/sections/about/AboutUniversity";
import AboutConference from "../components/sections/about/AboutConference";
import VideoHomepage from "../components/videoHomepage/VideoHomepage";
import CountryFlags from "../components/countryflags/Countryflag";
import CountryFlags2026 from "../components/countryflags/Countryflag2026";
import Homepageimg from "../components/homepageimg/Homepageimg";
import Homepagevideo from "../components/homepagevideo/Homepagevideo";
import HomepageSpeaker from "../components/homepagespeaker/Homepagespeaker";
import Homepagepublication from "../components/homepagepublication/Homepagepublication";
import Homepagekeynotesession from "../components/homepagekeynotesession/Homepagekeynotesession";
import HomepageKeynotespeaker from "../components/homepagespeaker/HomepageKeynotespeaker";
import Homepagemediapartner from "../components/homepagemediapartner/Homepagemediapartner";
import Homepagepublication2026 from "../components/homepagepublication/Homepagepublication2026";
import Home_page_publication2026 from "../components/homepagepublication/Home_page_publication2026";
// import Homepagepublication from "../components/homepagepublication/Homepagepublication";
import Indexing from "../components/sections/about/Indexing";
import FundedBy from "../components/sections/FundedBy";
import Announcements from "./Announcements";
import Homepageimg2026 from "../components/homepageimg/Homepageimg2026";
import KeynoteSessions from "../components/keynoteSessions/KeynoteSessions";
import KeynoteSessions2025 from "../components/keynoteSessions/KeynoteSessions2025";



const Home = () => {
  return (
    <>
      <Helmet>
        {/* Primary SEO */}
        <title>
          ICSCIS 2027 | 2nd International Conference on Sustainable Computing
          and Intelligent Systems | CSJMU Kanpur
        </title>

        {/* SEO Keywords */}
        <meta
          name="keywords"
          content="ICSCIS 2027, CSJMU Conference 2027, CSJM University Upcoming Conferences, ICSCIS, UIET Conference, CSE Conference, CSE Department UIET CSJM University Kanpur, CSJMU Conference, Emerging Computing, Communication Technologies, Sustainable Future, Artificial Intelligence, AI, Internet of Things, IoT, Cybersecurity, Research Conference, Academic Conference, CSJMU Upcoming Conferences, Sustainability Conference 2027, Intelligent Systems, Green Computing, Machine Learning, Data Science, Cloud Computing, Blockchain Technology, Sustainable Computing"
        />

        {/* <!-- Google Verification --> */}
        <meta
          name="google-site-verification"
          content="S1kNnN6xDcG2KvAT4Tl4Vr0NL2fItVi3XS5WbsUPZFU"
        />

        <meta
          name="description"
          content="Join the 2nd International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027), organised by UIET, Chhatrapati Shahu Ji Maharaj University, Kanpur, India. Explore research, paper submissions, keynote sessions and publication opportunities."
        />

        <meta
          name="keywords"
          content="ICSCIS 2027, International Conference, Sustainable Computing, Intelligent Systems, CSJMU Kanpur, UIET CSJMU, Research Conference 2027, Call for Papers, Artificial Intelligence, Machine Learning, Green Computing"
        />

        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />

        {/* Canonical URL */}
        <link
          rel="canonical"
          href="https://csjmu-icscis2027.vercel.app/"
        />

        {/* Open Graph / Facebook / LinkedIn */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="ICSCIS 2027 | CSJMU Kanpur"
        />
        <meta
          property="og:description"
          content="2nd International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027), organised by UIET, CSJMU Kanpur, India."
        />
        <meta
          property="og:url"
          content="https://csjmu-icscis2027.vercel.app/"
        />
        <meta
          property="og:site_name"
          content="ICSCIS 2027 | CSJMU Kanpur"
        />
        <meta
          property="og:image"
          content="https://csjmu-icscis2027.vercel.app/og__ICSCIS.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="ICSCIS 2027 | CSJMU Kanpur"
        />
        <meta
          name="twitter:description"
          content="Join ICSCIS 2027 at CSJMU Kanpur. Explore sustainable computing, intelligent systems and emerging research."
        />
        <meta
          name="twitter:image"
          content="https://csjmu-icscis2027.vercel.app/og__ICSCIS.jpg"
        />

        {/* Language */}
        <meta http-equiv="content-language" content="en-IN" />
      </Helmet>


      {/* <div className="relative"> */}

      {/* Floating Left Button */}
      {/* <Announcements /> */}

      {/* </div> */}

      <VideoHomepage />
      <Carousel />
      {/* <Homepagepublication2026 /> */}
      {/* <Homepagemediapartner /> */}
      {/* <FundedBy /> */}
      {/* <Indexing /> */}
      <div className="bg-gray-100 px-6 py-10 text-black rounded-lg">
        {/* Section: About the Conference */}
        <h2 className="text-center text-2xl font-semibold mb-6">
          About the Conference
        </h2>

        <p className="max-w-5xl mx-auto text-justify leading-7 space-y-4">
          <span>
            The{" "}
            <strong>
              2<sup>nd</sup> International Conference on Sustainable Computing and Intelligent Systems (ICSCIS 2027)
            </strong>{" "}
            is a distinguished global forum dedicated to advancing research and
            innovation at the intersection of cutting-edge computing,
            communication technologies, and sustainability.{" "}
          </span>

          <span className="mt-4">
            {/* Scheduled for{" "} */}
            <strong>
              {/* 17<sup>th</sup>–18<sup>th</sup> April 2026 */}
              {/* 20<sup>th</sup>–21<sup>st</sup> April 2026 */}
            </strong>
            This international conference aims to foster interdisciplinary
            collaboration to address urgent environmental, economic, and social
            challenges through sustainable technological solutions.
          </span>

          <span className="mt-4">
            In an era marked by rapid digital transformation and environmental
            concerns, the role of emerging computing and communication
            technologies in shaping a resilient and sustainable future is more
            critical than ever. <strong>ICSCIS 2027</strong> provides a
            platform for researchers, practitioners, industry leaders, and
            policymakers to share breakthrough ideas, promote green technology
            practices, and explore sustainable frameworks that minimize
            ecological footprints while maximizing societal benefits.
          </span>
        </p>
      </div>
      <AboutUniversity />
      <div className=" ">
        {/* <HomepageKeynotespeaker /> */}
        <Homepageimg2026 />
        <KeynoteSessions />
        <Home_page_publication2026 />
        <CountryFlags2026 />


        <Homepageimg />
        <KeynoteSessions2025 />
        <Homepagekeynotesession />
        <Homepagepublication />
        <CountryFlags />
        {/* 
        
        <Homepagevideo />
        <HomepageSpeaker />
        */}
      </div>
    </>
  );
};

export default Home;
