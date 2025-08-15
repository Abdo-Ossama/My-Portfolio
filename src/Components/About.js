import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

import JavascriptIcon from "@mui/icons-material/Javascript";
import { FaCss3Alt, FaAngular } from "react-icons/fa";

export default function About() {
  return (
    <>
      <section id="About">
        {/* Section-skills */}
        <Container maxWidth="xl" className="mt-24">
          <div className="flex flex-col md:flex-row justify-between items-center p-8 max-w-6xl mx-auto relative">
            {/* hero img .. */}
            <div className="relative w-full md:w-1/2 mb-8 md:mb-0">
              <img
                src="/images/about-banner.jpg"
                alt="description"
                className="w-full md:w-3/4 lg:w-4/5 rounded-xl relative mt-16"
              />
              <img
                src="/images/absolute-image.jpg"
                alt="description"
                className="w-32 sm:w-40 md:w-48 lg:w-56 rounded-xl absolute top-44 md:top-56 -left-8 md:-left-20 mt-16"
              />

              {/* css icon */}
              <Card
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 md:left-1/2"
                sx={{
                  minWidth: 80,
                  maxWidth: 100,
                  height: "auto",
                  width: "60%",
                  borderRadius: 2,
                  bgcolor: "#264de4",
                }}
              >
                <CardContent>
                  <Typography gutterBottom>
                    <FaCss3Alt
                      size={50}
                      className="sm:!text-60 md:!text-70"
                      color="#fff"
                    />
                  </Typography>
                </CardContent>
              </Card>

              {/* js icon */}
              <Card
                className="absolute top-1/4 left-0 md:left-[-18%]"
                sx={{
                  minWidth: 80,
                  maxWidth: 100,
                  height: "auto",
                  width: "60%",
                  borderRadius: 2,
                  bgcolor: "#FFC107",
                }}
              >
                <CardContent>
                  <Typography gutterBottom>
                    <JavascriptIcon
                      sx={{ fontSize: { xs: 50, sm: 60, md: 70 } }}
                    />
                  </Typography>
                </CardContent>
              </Card>

              {/* Angular icon */}
              <Card
                className="absolute top-5 right-0 md:right-10"
                sx={{
                  minWidth: 80,
                  maxWidth: 100,
                  height: "auto",
                  width: "60%",
                  borderRadius: 2,
                  bgcolor: "#DD0031",
                }}
              >
                <CardContent>
                  <Typography gutterBottom>
                    <FaAngular
                      style={{ fontSize: 50, sm: 60, md: 70, color: "#fff" }}
                    />
                  </Typography>
                </CardContent>
              </Card>
            </div>
            {/* hero img .. */}

            {/* About Content */}
            <div className="max-w-md text-center md:text-left w-full md:w-1/2">
              <h3 className="text-lg mb-4 text-rose-600">I'm a Developer</h3>
              <h1 className="text-4xl font-bold mb-6 text-white">
                I Develop Application that Help People
              </h1>
              <h3 className="text-xl mb-6 text-gray-700">
                Dliquip ex ea commo do conse namber onequa ute irure dolor in
                reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatu epteur sint occaecat cupidatat
              </h3>
              <p className="mb-8 text-gray-600">
                Krnon proident, sunt in culpa qui officia deserunt mollit anim
                id est laborum. Sed ut perspiciatis unde omnis
              </p>

              <a
                href="#Portfolio"
                className="bg-rose-600 px-8 py-3 rounded-lg text-white hover:bg-rose-700 transition"
              >
                View Portfolio
              </a>
            </div>
            {/* About Content */}
          </div>
        </Container>
      </section>
    </>
  );
}
