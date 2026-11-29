const CallForPaper = () => {
  return (
    <div className="w-full min-h-screen bg-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-6 text-justify">
        <div className="mb-6 flex justify-center">
          <a
            href="https://cmt3.research.microsoft.com/ICSCIS2026/Track/1/Submission/Create"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 mb-4 bg-blue-600 text-white font-semibold text-sm rounded-lg shadow hover:bg-blue-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-transform"
          >
            Submit Paper ICSCIS 2027
          </a>
        </div>

        <p className="mb-6">
          <strong>ICSCIS 2027</strong> invites original research
          contributions under the following thematic tracks, reflecting the
          latest innovations in computing, communication, and sustainable
          technologies. Each track is aligned with relevant{" "}
          <strong>UN Sustainable Development Goals (SDGs) </strong> to promote
          responsible and impactful research.
        </p>

        {/* List of SDGs */}
        <h2 className="text-2xl font-semibold mb-4">List of the 17 SDGs</h2>
        <ol className="list-decimal ml-6 mb-6 space-y-1">
          <li>
            <span className="font-bold">No Poverty</span> – End poverty in all
            its forms everywhere
          </li>
          <li>
            <span className="font-bold">Zero Hunger</span> – End hunger, achieve
            food security, and promote sustainable agriculture
          </li>
          <li>
            <span className="font-bold">Good Health and Well-being</span> –
            Ensure healthy lives and promote well-being for all
          </li>
          <li>
            <span className="font-bold">Quality Education</span> – Ensure
            inclusive and equitable quality education
          </li>
          <li>
            <span className="font-bold">Gender Equality</span> – Achieve gender
            equality and empower all women and girls
          </li>
          <li>
            <span className="font-bold">Clean Water and Sanitation</span> –
            Ensure availability and sustainable management of water and
            sanitation
          </li>
          <li>
            <span className="font-bold">Affordable and Clean Energy</span> –
            Ensure access to sustainable and modern energy for all
          </li>
          <li>
            <span className="font-bold">Decent Work and Economic Growth</span> –
            Promote sustained, inclusive, and sustainable economic growth
          </li>
          <li>
            <span className="font-bold">
              Industry, Innovation, and Infrastructure
            </span>{" "}
            – Build resilient infrastructure, promote sustainable
            industrialization
          </li>
          <li>
            <span className="font-bold">Reduced Inequalities</span> – Reduce
            inequality within and among countries
          </li>
          <li>
            <span className="font-bold">
              Sustainable Cities and Communities
            </span>{" "}
            – Make cities inclusive, safe, resilient, and sustainable
          </li>
          <li>
            <span className="font-bold">
              Responsible Consumption and Production
            </span>{" "}
            – Ensure sustainable consumption and production patterns
          </li>
          <li>
            <span className="font-bold">Climate Action</span> – Take urgent
            action to combat climate change and its impacts
          </li>
          <li>
            <span className="font-bold">Life Below Water</span> – Conserve and
            sustainably use oceans, seas, and marine resources
          </li>
          <li>
            <span className="font-bold">Life on Land</span> – Protect, restore,
            and promote sustainable use of terrestrial ecosystems
          </li>
          <li>
            <span className="font-bold">
              Peace, Justice, and Strong Institutions
            </span>{" "}
            – Promote peaceful and inclusive societies
          </li>
          <li>
            <span className="font-bold">Partnerships for the Goals</span> –
            Strengthen implementation and global partnerships for sustainable
            development
          </li>
        </ol>

        {/* Conference Tracks */}
        <h2 className="text-2xl font-semibold mb-4">Conference Tracks</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-gray-300">
                <th scope="col" className="w-[40%] px-2 py-3 font-semibold">
                  Track
                </th>
                <th scope="col" className="px-2 py-3 font-semibold">
                  Suggested research areas
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="px-2 py-3">
                  1. Human-Centred and Trustworthy AI
                </td>
                <td className="px-2 py-3">
                  Explainable AI, responsible AI, trustworthy LLMs, AI
                  governance
                </td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="px-2 py-3">
                  2. Intelligent Perception and Multimodal Computing
                </td>
                <td className="px-2 py-3">
                  Computer vision, image processing, medical imaging, multimodal
                  AI
                </td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="px-2 py-3">
                  3. Next-Generation Intelligent Systems
                </td>
                <td className="px-2 py-3">
                  Deep learning, generative AI, RAG, intelligent decision
                  support
                </td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="px-2 py-3">
                  4. Connected Intelligence and Autonomous Systems
                </td>
                <td className="px-2 py-3">
                  IoT, edge intelligence, 5G/6G, robotics, cyber-physical
                  systems
                </td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="px-2 py-3">
                  5. Secure and Privacy-Preserving Computing
                </td>
                <td className="px-2 py-3">
                  Cybersecurity, blockchain, federated learning, data privacy
                </td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="px-2 py-3">
                  6. Sustainable Digital Infrastructure
                </td>
                <td className="px-2 py-3">
                  Green AI, energy-aware algorithms, sustainable cloud
                  computing, efficient data centres
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CallForPaper;
