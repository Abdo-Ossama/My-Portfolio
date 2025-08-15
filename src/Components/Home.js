import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

export default function Home() {
  return (
    <section id="Home">
      <Container maxWidth="lg" className="mt-12 ">
        {/* Hero Section */}
        <div className=" lg:h-auto flex flex-col md:flex-row justify-between items-center p-4 xs:p-6 md:p-8 max-w-6xl mx-auto relative gap-4 xs:gap-6 md:gap-8">
         
          <div className="max-w-md text-center md:text-left">
            <h3 className="text-base xs:text-lg mb-2">Hello I'm</h3>
            <h1 className="text-2xl xs:text-3xl sm:text-4xl font-bold mb-2">
              Abdelrahman Osama
            </h1>
            <h3 className="text-base xs:text-lg sm:text-xl mb-4 text-gray-700">
              Web Developer from Shibin-elkom
            </h3>
            <p className="mb-6 text-gray-600 text-xs xs:text-sm sm:text-base">
              Passionate web developer with experience in building responsive
              and user-friendly websites. Skilled in React.Js, Node.Js, and
              modern web technologies.
            </p>

            <div className="flex xs:flex-row gap-3 xs:gap-4 justify-center md:justify-start">
              <button className="bg-rose-600 px-4 xs:px-6 py-2 rounded-lg text-white hover:bg-rose-700 transition text-xs xs:text-sm sm:text-base">
                Get a quote
              </button>
              <a
                href="#About"
                className="px-4 xs:px-6 py-2 rounded-lg text-white transition text-xs xs:text-sm sm:text-base"
              >
                About Me
              </a>
            </div>
          </div>

          {/* hero img */}
          <div className="relative">
            <img
              src="/images/hero.jpg"
              alt="hero-img"
              className="w-48 xs:w-56 sm:w-72 rounded-xl mx-auto"
            />

            {/* Cards:  */}
            <div className="">
              <Card
                sx={{
                  minWidth: 80,
                  maxWidth: 120,
                  position: "absolute",
                  top: "20%",
                  left: "-15%",
                  borderRadius: 3,
                }}
              >
                <CardContent>
                  <Typography
                    gutterBottom
                    sx={{
                      color: "text.secondary",
                      fontSize: 14,
                      fontWeight: "bolder",
                      display: "flex",
                      gap: 1,
                      lineHeight: 1,
                    }}
                  >
                    <span
                      className="text-blue-300"
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        margin: "auto",
                      }}
                    >
                      12
                    </span>
                    Years of Success
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  minWidth: 60,
                  maxWidth: 80,
                  position: "absolute",
                  top: "-5%",
                  left: "75%",
                  borderRadius: 3,
                }}
              >
                <CardContent>
                  <EmojiEventsIcon
                    sx={{
                      width: "100%",
                      height: "25%",
                      color: "#FFC107",
                      mb: 1,
                      mt: -1,
                    }}
                  />
                </CardContent>
              </Card>

              <Card
                sx={{
                  minWidth: 80,
                  maxWidth: 180,
                  position: "absolute",
                  top: "70%",
                  left: "60%",
                  borderRadius: 3,
                }}
              >
                <CardContent>
                  <Typography
                    gutterBottom
                    sx={{
                      color: "text.secondary",
                      fontSize: 18,
                      fontWeight: "bold",
                      display: "flex",
                      gap: 1,
                      lineHeight: 1.2,
                    }}
                  >
                    <span
                      style={{
                        color: "blue",
                        fontSize: "28px",
                        margin: "auto",
                      }}
                    >
                      800+
                    </span>
                    Projects <br /> Completed
                  </Typography>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}