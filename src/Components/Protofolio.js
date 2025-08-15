import Container from "@mui/material/Container";

export default function Protofolio() {
  return (
    <>
      <section id="Portfolio">
        <Container maxWidth="xl" className="mt-24">
          <div className="text-center">
            <h3 className="text-rose-600 text-lg">Portfolio</h3>
            <h1 className="text-white mb-2 text-2xl">My Amazing Works</h1>
            <h4 className="text-slate-500 text-lg">
              Dliquip ex ea commo do conse namber onequa ute irure dolor in
              reprehen derit in voluptate
            </h4>
          </div>

          {/* project 1 */}
          <div className="duration-500 w-full sm:w-3/4 h-auto sm:h-96 mx-auto rounded-2xl mt-20 flex flex-col sm:flex-row items-center sm:items-start p-6 sm:pl-20 bg-protoflio1">
            <div className="text-center sm:text-left">
              <p className="text-lg text-rose-500">Youtube</p>
              <h1 className="text-3xl font-bold text-white">
                Web Application for
                <br />
                Desevire
              </h1>
              <button className="mt-4 px-6 py-2 bg-rose-500 text-white font-semibold rounded-full hover:bg-rose-600 transition">
                View Project
              </button>
            </div>
          </div>

          {/* project 2 */}
          <div className="duration-500 w-full sm:w-3/4 h-auto sm:h-96 mx-auto rounded-2xl mt-20 flex flex-col sm:flex-row items-center sm:items-start sm:justify-end p-6 sm:pr-32 bg-protoflio2">
            <div className="text-center sm:text-left">
              <p className="text-lg text-rose-500">Vimeo</p>
              <h1 className="text-3xl font-bold text-white">
                Web Application for
                <br />
                Desevire
              </h1>
              <button className="mt-4 px-6 py-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition">
                View Project
              </button>
            </div>
          </div>

          {/* project 3 */}
          <div className="duration-500 w-full sm:w-3/4 h-auto sm:h-96 mx-auto rounded-2xl mt-20 flex flex-col sm:flex-row items-center sm:items-start sm:justify-start p-6 sm:pl-32 bg-protoflio3">
            <div className="text-center sm:text-left">
              <p className="text-xl text-rose-500">SoundCloud</p>
              <h1 className="text-3xl font-bold text-white">
                Web Application for
                <br />
                Desevire
              </h1>
              <button className="mt-4 px-6 py-2 text-white bg-rose-500 hover:bg-rose-800 rounded-full transition">
                View Project
              </button>
            </div>
          </div>

          {/* project 4 */}
          <div className="duration-500 w-full sm:w-3/4 h-auto sm:h-96 mx-auto rounded-2xl mt-20 flex flex-col sm:flex-row items-center sm:items-start sm:justify-end p-6 sm:pr-32 bg-protoflio4">
            <div className="text-center sm:text-left">
              <p className="text-lg text-rose-700">Vimeo</p>
              <h1 className="text-3xl font-bold text-white">
                Web Application for
                <br />
                Desevire
              </h1>
              <button className="mt-4 px-6 py-2 text-white bg-rose-500 hover:bg-rose-800 rounded-full transition">
                View Project
              </button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
