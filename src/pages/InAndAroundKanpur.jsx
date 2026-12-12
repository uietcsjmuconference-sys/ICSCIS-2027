// import tajMahal from "../assets/inAndAroundKanpur/tajMahal.jpeg";
// import chitrakoot from "../assets/inAndAroundKanpur/chitrakoot.png";
// import prayagraj from "../assets/inAndAroundKanpur/prayagraj.png";
// import varanasi from "../assets/inAndAroundKanpur/varanasi.png";
// import vrindavan from "../assets/inAndAroundKanpur/vrindavan.png";
// import sarnath from "../assets/inAndAroundKanpur/sarnath.png";
// import Ayodhya from "../assets/inAndAroundKanpur/ayodhya.jpeg";
// import Dudhwa from "../assets/inAndAroundKanpur/dudhwa.jpeg";
// import jkTemple from "../assets/inAndAroundKanpur/jkTemple.jpg";


import agra from "../assets/inAndAroundKanpur/tajMahal.jpeg";
import varanasi from "../assets/inAndAroundKanpur/varanasi.png";
import prayagraj from "../assets/inAndAroundKanpur/prayagraj.png";
import jkTemple from "../assets/inAndAroundKanpur/jkTemple.jpg";
import chitrakoot from "../assets/inAndAroundKanpur/chitrakoot.png";
import vrindavan from "../assets/inAndAroundKanpur/vrindavan.png";
import ayodhya from "../assets/inAndAroundKanpur/ayodhya.jpeg";
import sarnath from "../assets/inAndAroundKanpur/sarnath.png";
import dudhwa from "../assets/inAndAroundKanpur/dudhwa.jpeg";

const InAndAroundKanpur = () => {
    return (
        <div>
            {/* Heading */}
            <div className="mt-8 mb-16 text-center fade-enter-done">
                <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold tracking-widest uppercase text-teal-900 bg-amber-200 rounded-full">
                    Explore Uttar Pradesh
                </span>
                <h1 className="text-4xl font-bold text-teal-800 dark:text-teal-300 mb-4">
                    IN AND AROUND KANPUR
                </h1>
                <div className="mx-auto h-1 w-24 rounded bg-amber-500"></div>
            </div>

            {/* Cards Container */}
            <div className="flex justify-evenly flex-wrap">

                {/* JK Temple */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={jkTemple} alt="JK Temple" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            In Kanpur
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            JK Temple
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            The Juggilal Kamlapat Temple is Kanpur's own landmark, dedicated
                            to Radha-Krishna. Its white marble spires, carved halls and
                            landscaped grounds combine traditional temple style with a modern
                            touch, making it a calm stop within the city.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/JK_Temple"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Agra */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={agra} alt="Agra" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Heritage
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Agra
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            Home to the Taj Mahal, the ivory-white marble mausoleum Shah Jahan
                            built for Mumtaz Mahal between 1631 and 1653. A UNESCO World
                            Heritage Site, it is admired for its symmetry and its blend of
                            Persian, Islamic and Indian design. Agra Fort and Fatehpur Sikri
                            are nearby.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Taj_Mahal"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                

                {/* Prayagraj */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={prayagraj} alt="Prayagraj" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Pilgrimage
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Prayagraj
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            Prayagraj sits at the Triveni Sangam, where the Ganga, Yamuna and
                            the mythical Saraswati meet. It hosts the Kumbh Mela and the
                            annual Magh Mela, and its landmarks include the Allahabad Fort
                            and Anand Bhavan.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Prayagraj"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Varanasi */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={varanasi} alt="Varanasi" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Spiritual
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Varanasi
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            Also called Kashi or Banaras, Varanasi is among the oldest
                            continuously inhabited cities in the world. Visitors come for the
                            Kashi Vishwanath Temple, a sunrise boat ride past the ghats, and
                            the evening Ganga aarti at Dashashwamedh Ghat.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Varanasi"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Ayodhya */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={ayodhya} alt="Ayodhya" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Sacred City
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Ayodhya
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            Ayodhya is revered as the birthplace of Lord Rama and sits on the
                            Sarayu river. The Ram Janmabhoomi temple, Hanuman Garhi and Kanak
                            Bhawan draw pilgrims all year, and Deepotsav lights the ghats
                            every Diwali.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Ayodhya"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Chitrakoot */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={chitrakoot} alt="Chitrakoot" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Ramayana Trail
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Chitrakoot
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            On the Uttar Pradesh and Madhya Pradesh border, Chitrakoot is
                            believed to be where Rama, Sita and Lakshmana spent years of
                            their exile. Walk the Mandakini river at Ramghat, circle the
                            sacred Kamadgiri hill, and visit the Gupt Godavari caves.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Chitrakoot,_Madhya_Pradesh"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Dudhwa National Park */}
                {/* <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={dudhwa} alt="Dudhwa National Park" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Wildlife
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Dudhwa National Park
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            Set in the Terai grasslands near the Nepal border, Dudhwa
                            protects tigers, swamp deer, one-horned rhinoceros and hundreds
                            of bird species. The park is generally open for safaris between
                            November and June.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Dudhwa_National_Park"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div> */}

                {/* Vrindavan */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={vrindavan} alt="Vrindavan" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Krishna Land
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Vrindavan
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            Vrindavan is tied to the childhood of Lord Krishna and is filled
                            with temples such as Banke Bihari, Prem Mandir and the ISKCON
                            Temple. The town is liveliest during Janmashtami, Holi and the
                            Radhashtami celebrations.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Vrindavan"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                

                {/* Sarnath */}
                <div className="max-w-xs bg-stone-50 border border-teal-100 rounded-2xl shadow-md dark:bg-gray-800 dark:border-gray-700 mb-8 overflow-hidden">
                    <div className="relative">
                        <img className="h-48 w-full object-cover" src={sarnath} alt="Sarnath" />
                        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold text-teal-950 bg-amber-300 rounded-full">
                            Buddhist Site
                        </span>
                    </div>
                    <div className="p-5 border-t-4 border-amber-400">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-teal-900 dark:text-white">
                            Sarnath
                        </h5>
                        <p className="card-desc mb-3 font-normal text-xs text-gray-700 dark:text-gray-400 text-justify">
                            Just outside Varanasi, Sarnath is where the Buddha gave his first
                            sermon. The towering Dhamek Stupa, ancient monastery ruins, the
                            Ashoka Pillar remains and a museum holding the Lion Capital make
                            it a quiet, rewarding visit.
                        </p>
                        <a
                            href="https://en.wikipedia.org/wiki/Sarnath"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-teal-700 rounded-full hover:bg-amber-500 hover:text-teal-950 focus:ring-4 focus:outline-none focus:ring-amber-300 dark:bg-teal-600 dark:hover:bg-amber-400 dark:focus:ring-amber-700"
                        >
                            Read more
                            <svg
                                className="w-3.5 h-3.5 ms-2 rtl:rotate-180"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 14 10"
                            >
                                <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M1 5h12m0 0L9 1m4 4L9 9"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                
            </div>
        </div>
    );
};

export default InAndAroundKanpur;