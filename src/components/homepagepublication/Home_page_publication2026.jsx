import React from "react";
import { Link } from "react-router-dom";
import commingsoon from "../../assets/publication/comingsoon.png";
import Recent_Advances_Cover from "../../assets/publication/Recent_Advances_in_Smart_Communication.jpeg"
import Ensuring_Secure_cover from "../../assets/publication/Ensuring_Secure_Connectivity_cover_page.jpeg"

const publications = [
  {
    title:
      "Recent Advances in Smart Communication Technologies for a Sustainable Future",
    authors:
      "Valentina E. Balas (Aurel Vlaicu University of Arad, Romania), Hari Mohan Pandey (Bournemouth University, UK), Mohd. Anshari Bin Ali (Universiti Brunei Darussalam, Brunei), Vineeta Singh (Chhatrapati Shahu Ji Maharaj University, Kanpur, India), and Alok Kumar (Chhatrapati Shahu Ji Maharaj University, Kanpur, India)",
    release: "November, 2025",
    copyright: "© 2026",
    pages: "508",

    coverImage: Recent_Advances_Cover,
    subheading: "Bibliographic Information",
    publicationStatus: "E-Book and Print Version Available for Purchase",
    isbn13: "9798337335414",
    isbn13_Softcover: "9798337335421",
    eisbn13: "9798337335438",
    DOI: "10.4018/979-8-3373-3541-4",
    booklink: "https://share.google/JD7cBfV1SAQ6XnrtH",
  },
  {
    title: "Ensuring Secure Connectivity Through AI-Powered Wireless Systems",
    authors:
      "Valentina E. Balas (Aurel Vlaicu University of Arad, Romania), Hari Mohan Pandey (Bournemouth University, UK), Shilpa Mehta (Independent Researcher, New Zealand), Vineeta Singh (Chhatrapati Shahu Ji Maharaj University, Kanpur, India), and Kapil Joshi (Uttaranchal University, India)",
    release: "December, 2025",
    copyright: "© 2026",
    pages: "520",

    coverImage: Ensuring_Secure_cover,
    subheading: "Bibliographic Information",
    publicationStatus: "E-Book and Print Version Available for Purchase",
    isbn13: "9798337335766",
    isbn13_Softcover: "9798337335773",
    eisbn13: "9798337335780",
    DOI: "10.4018/979-8-3373-3576-6",
    booklink: "https://share.google/6GWseY1JkxnqLjzvD",
  },
  {
    title: "AI-Driven Decision Making",
    authors:
      "Vineeta Singh (CSJM University Kanpur India), Valentina Emilia Balas (Aurel Vlaicu University of Arad Romania), Hari Pandey (Bournemouth University UK), Alok Kumar (CSJM University Kanpur India) and Vandana Dixit Kaushik (HBTU Kanpur India)",
    release: "N/A",
    copyright: "© 2026",
    pages: "N/A",

    visitLink:
      "https://benthambooks.com/future-books-by-subject/business-and-economics-and-finance-and-accounting/sub-category/business-technology-and-entrepreneurship/",
  },
];

const Home_page_publication2026 = () => {
  return (
    <div className="w-full bg-gray-100 py-12 rounded-2xl px-4 ">
      {/* Heading */}
      <h1 className="text-3xl font-bold text-center mb-10">
        ICSCIS 2026 Conference Proceedings
      </h1>
      <h3 className="text-2xl font-bold text-center mb-10">
        Few high quality accepted papers with substantial revision are the part of Conference Proceedings with Atlantis Press SPRINGER
      </h3>
      <div className="flex justify-center gap-4 mb-6">
        <Link
          to="/publication-status"
          className="px-6 py-2 rounded-full bg-blue-600 text-white font-semibold"
        >
          Click Here
        </Link>
      </div>
    </div>
  );
};

export default Home_page_publication2026;
