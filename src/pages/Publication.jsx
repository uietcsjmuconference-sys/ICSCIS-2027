import { useState } from "react";

const publicationStatements = [
  "Successfully presented papers with high quality research content will be considered under Scopus/Web of Science-indexed conference proceedings with reputed Publisher. ",
  "High-quality submissions presented at the conference may be recommended for consideration in reputed SCIE/Scopus-indexed journals and Scopus-indexed edited books, subject to fulfilment of the respective publishers' requirements and prescribed criteria relating to research quality, originality, novelty, technical contribution and scope.",
  "The recommendation or referral of a manuscript does not constitute a guarantee of publication. All manuscripts will remain subject to the independent peer-review, editorial evaluation and final acceptance decisions of the respective journals or publishers. Publication charges, where applicable, shall be governed by the respective publisher's policies.",
  "The conference organisers shall facilitate the referral process but shall not be responsible for publication decisions, publication timelines or indexing outcomes determined by publishers or indexing agencies.",
];

const publicationTermPattern =
  /(Scopus\/Web of Science[-\s]+indexed|conference\s+proceedings?|SCIE(?:\/Scopus)?[-\s]+indexed(?:\s+edited)?\s+(?:books?|journals?)|Scopus[-\s]+indexed(?:\s+edited)?\s+(?:books?|journals?))/gi;

const PublicationContent = () => {
  return (
    <section className="mx-auto max-w-5xl">
      <header className="mb-8 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
          ICSCIS 2027
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-blue-950 sm:text-4xl">
          Publication Opportunities
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
          Publication pathways and important information for conference
          authors.
        </p>
      </header>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
        <ol className="space-y-4 text-left">
          {publicationStatements.map((statement, index) => (
            <li key={index} className="flex gap-3 leading-7 text-gray-700">
              <span
                aria-hidden="true"
                className="flex-shrink-0 font-semibold text-blue-900"
              >
                {index + 1})
              </span>
              <p>
                {statement.split(publicationTermPattern).map((part, partIndex) =>
                  partIndex % 2 === 1 ? (
                    <strong key={partIndex}>{part}</strong>
                  ) : (
                    part
                  ),
                )}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

const Publication = () => {
  const [announcementOpen, setAnnouncementOpen] = useState(false);

  return (
    <>
      <main className="bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
        <PublicationContent />
      </main>

      <button
        type="button"
        onClick={() => setAnnouncementOpen(true)}
        className="fixed left-3 top-1/2 z-40 -translate-y-1/2 -rotate-90 origin-left rounded-r-lg bg-third px-4 py-2 font-semibold text-white transition hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Announcements
      </button>

      {announcementOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setAnnouncementOpen(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="publication-announcement-title"
            className="max-h-[85vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-gray-50 p-5 shadow-xl sm:p-8"
          >
            <header className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
              <h2
                id="publication-announcement-title"
                className="text-xl font-semibold text-blue-950"
              >
                Announcements
              </h2>
              <button
                type="button"
                onClick={() => setAnnouncementOpen(false)}
                aria-label="Close announcements"
                className="rounded-md px-3 py-1 text-xl text-gray-500 transition hover:bg-gray-200 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                ×
              </button>
            </header>

            <PublicationContent />

            <div className="mt-6 flex justify-end border-t border-gray-200 pt-4">
              <button
                type="button"
                onClick={() => setAnnouncementOpen(false)}
                className="rounded-lg bg-third px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
};

export default Publication;
