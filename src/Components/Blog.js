import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

export default function Blog({ img, title, description }) {
  return (
    <section id="Blog">
      {/* Section-Blog */}
      <Container maxWidth="xl" className="py-8">
        <Grid
          container
          justifyContent="center"
          alignItems="center"
          rowSpacing={{ xs: 3, sm: 4, md: 5 }}
          columnSpacing={{ xs: 2, sm: 3, md: 4 }}
        >
          <Grid item xs={10} sm={6} md={4} lg={3}>
            <div className="flex flex-col items-center justify-center max-w-xs sm:max-w-sm mx-auto space-y-3 sm:space-y-4">
              <img
                src={img}
                alt={title}
                className="w-full max-w-[280px] rounded-xl hover:scale-105 duration-300 cursor-pointer"
              />
              <h2 className="text-rose-600 text-lg sm:text-xl hover:text-rose-800 cursor-pointer text-center font-medium">
                {title}
              </h2>
              <p className="text-white text-sm sm:text-base cursor-pointer whitespace-pre-line text-center">
                {description}
              </p>
            </div>
          </Grid>
        </Grid>
      </Container>
    </section>
  );
}
