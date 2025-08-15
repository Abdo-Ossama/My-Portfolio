import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import ContactsIcon from "@mui/icons-material/Contacts";
import { MdEmail, MdLocationOn } from "react-icons/md";

export default function Contact() {
  return (
    <>
      <section id="Contact">
        {/* Section-Contact */}
        <Container maxWidth="md " className=" h-screen">
          {/* ParentGrid ....  */}
          <Grid
            container
            spacing={8}
            className="bg-blue-950 h-[105vh]  w-full mx-auto sm:py-10 sm:h-[90vh] sm:ml-24 md:w-[80%] items-center rounded-2xl "
          >
            {/* part 1 of grid....  */}
            <Grid item xs={12} md={6} className=" px-10 md:ml-24">
              <div className="space-y-6">
                <div className="leading-loose">
                  <h2 className="text-2xl text-rose-500 font-semibold">
                    Don't be shy
                  </h2>
                  <h1 className="text-4xl text-white font-bold">
                    Drop Me a Line
                  </h1>
                </div>
                <div>
                  <input
                    className="w-full py-3 px-16 rounded-lg text-lg text-gray-900 placeholder-gray-400 focus:outline-none"
                    type="text"
                    placeholder="Name :"
                  />
                </div>

                <div>
                  <input
                    className="w-full py-3 px-16 rounded-lg text-lg text-gray-900 placeholder-gray-400 focus:outline-none "
                    type="text"
                    placeholder="Email :"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Message"
                    className="w-full py-16 px-20 rounded-lg text-lg text-gray-900 placeholder-gray-400 focus:outline-none "
                  />
                </div>
                <div>
                  <button className="w-full md:w-auto py-4 px-2 md:px-24  mx-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition text-lg font-bold">
                    Submit Message
                  </button>
                </div>
              </div>
            </Grid>

            {/* part 2 of grid....  */}
            <Grid item xs={12} md={6} className="px-11 -py-16 ">
              <div className="flex flex-col space-y-4 w-full">
                {/* Address */}
                <div className=" rounded-full h-28 w-28 bg-slate-600 relative">
                  <MdLocationOn className="absolute left-10 top-9  text-rose-500 text-4xl" />
                  <div className="absolute top-6 left-32 md:left-36 w-full">
                    <h1 className="text-white text-2xl">Adress</h1>
                    <h2 className=" text-slate-600">Shibin-elkom</h2>
                  </div>
                </div>
                {/* Address ======*/}

                {/* Email */}
                <div className=" rounded-full h-28 w-28 bg-slate-600 relative">
                  <div className=" rounded-full h-28 w-28 bg-slate-600 relative">
                    <MdEmail className="absolute left-10 top-9  text-rose-500 text-3xl" />

                    <div className="absolute top-6 left-32 md:left-36 w-full">
                      <h1 className="text-white text-2xl">Email :</h1>
                      <h2 className=" text-slate-600">abdo@gmail.com</h2>
                    </div>
                  </div>
                </div>
                {/* Email ====*/}

                {/* Phone */}
                <div className=" rounded-full h-28 w-28 bg-slate-600 relative">
                  <ContactsIcon
                    className="absolute left-11 top-10  text-rose-500"
                    sx={{ fontSize: 28 }}
                  />

                  <div className="absolute top-6 left-32 md:left-36 w-full">
                    <h1 className="text-white text-2xl">Phone</h1>
                    <h2 className=" text-slate-600">01095160180</h2>
                  </div>
                </div>
                {/* Phone =====*/}
              </div>
            </Grid>
          </Grid>
        </Container>
      </section>
    </>
  );
}
