import React from "react";

const Impdate = () => {
  return (
    <div className="important-dates mb-4">
      <div className="max-w-4xl mx-auto mt-4 text-center">
        <h1 className="important-dates__title text-4xl font-bold text-primary mb-8">IMPORTANT DATES</h1>

        <table className="important-dates__table table-auto w-full text-left bg-white border-collapse shadow-lg">
          <thead className="important-dates__table-head text-white">
            <tr>
              <th className="px-6 py-4 text-xl font-semibold border border-gray-300">
                EVENTS
              </th>
              <th className="px-6 py-4 text-xl font-semibold border border-gray-300">
                DATE
              </th>
            </tr>
          </thead>

          <tbody>
            {/* Row 1 */}
            <tr>
              <td className="px-6 py-4 border border-gray-300 text-lg">
                Last date for <span className="font-bold">final paper submission:</span>
              </td>
              <td className="px-6 py-4 border border-gray-300 text-lg">
                {/* <del className="text-secondary">25 October 2025</del>
                <del className="text-secondary ml-2">25 November 2025</del>
                <del className="text-black ml-2">25 December 2025</del>
                <del className="text-black ml-2">25 January 2026</del>
                <del className="text-black ml-2">28 February 2026</del>
                <del className="text-black ml-2">5 March 2026</del> */}

                <span className="important-dates__date font-semibold ml-2">
                  15th Feb 2027
                </span>
              </td>
            </tr>

            {/* Row 2 */}
            <tr className="bg-gray-100">
              <td className="px-6 py-4 border border-gray-300 text-lg">
                Notification of{" "}
                <span className="font-bold underline decoration-primary decoration-1">
                  acceptance
                </span>
                :
              </td>
              <td className="px-6 py-4 border border-gray-300 text-lg">
                {/* <del className="text-secondary">15 December 2025</del>
                <del className="text-black ml-2">15 January 2026</del>
                <del className="text-black ml-2">25 February 2026</del>
                <del className="text-black ml-2">15 March 2026</del>
                <del className="text-black ml-2">20 March 2026</del>
                <del className="text-black ml-2">26 March 2026</del>
                <del className="text-black ml-2">29 March 2026</del> */}
                <span className="important-dates__date font-semibold ml-2">
                  15th March 2027
                </span>
              </td>
            </tr>

            {/* Row 3 */}
            <tr>
              <td className="px-6 py-4 border border-gray-300 text-lg">
                Last date for{" "}
                <span className="font-bold underline decoration-primary decoration-1">
                  registration
                </span>
                :
              </td>
              <td className="px-6 py-4 border border-gray-300 text-lg">
                {/* <del className="text-secondary">05 January 2026</del>
                <del className="text-black ml-2">25 January 2026</del>
                <del className="text-black ml-2">25 March 2026</del>
                <del className="text-black ml-2">05 April 2026</del> */}

                <span className="important-dates__date font-semibold ml-2">
                  01st April 2027
                </span>
              </td>
            </tr>

            {/* Row 4 */}
            <tr className="bg-gray-100">
              <td className="px-6 py-4 border border-gray-300 text-lg">
                Conference Dates:
              </td>
              <td className="px-6 py-4 border border-gray-300 text-lg">
                <span className="important-dates__date font-semibold ml-2">
                  16th - 17th April 2027
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Impdate;
