import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
export default function Skills() {
  return (
    <>
      <section id="Skills">
        <Container maxWidth="lg " className="h-[85vh] ">
          {/* Section-skills */}
          <div className="text-center mt-32">
            <h3 className="text-rose-600 text-lg">My Skills</h3>
            <h1 className="text-white mb-2 text-2xl">
              I Develop Skills Regularly
            </h1>
            <h4 className="text-slate-500  text-lg">
              Dliquip ex ea commo do conse namber onequa ute irure dolor in
              reprehen derit in voluptate
            </h4>
          </div>

          <Grid container spacing={3} className="flex justify-around my-32">
            <Grid item xs={6} md={4}>
              <div className="space-y-12">
                {/* React Skill  */}
                <div className="w-[380px] h-2 bg-white relative">
                  <div className="w-[88%] h-2 bg-red-700"></div>
                  <span className="absolute -top-6 left-3 text-md text-white font-bold">
                    React.js
                  </span>
                  <span className="absolute -top-6 right-3 text-md  text-white font-bold">
                    90%
                  </span>
                </div>
                {/*  React Skill  ===  */}

                {/* MongoDB Skill  */}
                <div className="w-[380px] h-2 bg-white relative">
                  <div className="w-[93%] h-2 bg-red-700"></div>
                  <span className="absolute -top-6 left-3 text-md text-white font-bold">
                    MongoDB
                  </span>
                  <span className="absolute -top-6 right-3 text-md  text-white font-bold">
                    93%
                  </span>
                </div>
                {/* MongoDB Skill ===== */}

                {/* Node.js Skill  */}
                <div className="w-[380px] h-2 bg-white relative">
                  <div className="w-[91%] h-2 bg-red-700"></div>
                  <span className="absolute -top-6 left-3 text-md text-white font-bold">
                    Node.js
                  </span>
                  <span className="absolute -top-6 right-3 text-md  text-white font-bold">
                    91%
                  </span>
                </div>
                {/* Node.js Skill ===== */}
              </div>
            </Grid>
            <Grid item xs={6} md={4}>
              <div className="space-y-12">
                {/*   Next.js Skill  */}
                <div className="w-[380px] h-2 bg-white relative mt-4">
                  <div className="w-[80%] h-2 bg-red-700"></div>
                  <span className="absolute -top-6 left-3 text-md text-white font-bold">
                    Next.js
                  </span>
                  <span className="absolute -top-6 right-3 text-md  text-white font-bold">
                    80%
                  </span>
                </div>
                {/*   Next.js Skill ==== */}

                {/*  Talwind Css Skill  */}
                <div className="w-[380px] h-2 bg-white relative">
                  <div className="w-[91%] h-2 bg-red-700"></div>
                  <span className="absolute -top-6 left-3 text-md text-white font-bold">
                    Talwind Css
                  </span>
                  <span className="absolute -top-6 right-3 text-md  text-white font-bold">
                    91%
                  </span>
                </div>
                {/*  Talwind Css Skill ====  */}

                {/*    SQL Skill  */}
                <div className="w-[380px] h-2 bg-white relative">
                  <div className="w-[88%] h-2 bg-red-700"></div>
                  <span className="absolute -top-6 left-3 text-md text-white font-bold">
                    SQL
                  </span>
                  <span className="absolute -top-6 right-3 text-md  text-white font-bold">
                    92
                  </span>
                </div>
                {/*    SQL Skill  ==*/}
              </div>
            </Grid>
          </Grid>
        </Container>
      </section>
    </>
  );
}
