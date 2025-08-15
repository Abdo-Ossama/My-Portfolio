import Grid from "@mui/material/Grid";

export default function Footer() {
  return (
    <div className="w-full bg-black py-8">
      <Grid
        container
        className="px-6 sm:px-12"
        alignItems="center"
        justifyContent="space-between"
      >
        <Grid item xs={12} sm={6}>
          <h1 className="text-white text-center sm:text-left text-sm sm:text-base">
            © 2022 codewithsadee. All Rights Reserved
          </h1>
        </Grid>
        <Grid item xs={12} sm={6}>
          <div className="flex justify-center sm:justify-end space-x-6 mt-4 sm:mt-0">
            <a
              href="#home"
              className="text-white text-sm sm:text-base hover:text-rose-500 transition"
            >
              Terms & Conditions
            </a>
            <a
              href="#About"
              className="text-white text-sm sm:text-base hover:text-rose-500 transition"
            >
              Privacy Policy
            </a>
          </div>
        </Grid>
      </Grid>
    </div>
  );
}
