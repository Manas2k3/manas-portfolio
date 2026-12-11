const publicSite = "https://manas-portfolio-livid.vercel.app";

export const siteUrl = new URL(process.env.NEXT_PUBLIC_BASE_URL || publicSite).origin;

export const portfolio = {
  name: "Manas Ranjan Sethi",
  role: "Flutter / Mobile Engineer",
  email: "manassethi2201@gmail.com",
  github: "https://github.com/Manas2k3",
  linkedin: "https://www.linkedin.com/in/manas-ranjan-sethi-flutter-dev/",
  playStore: "https://play.google.com/store/apps/details?id=com.mosaif.gibud",
  ikshana: "https://github.com/Manas2k3/Ikshana",
  leaf: "https://github.com/Manas2k3/Leaf-AgriApp",
};
