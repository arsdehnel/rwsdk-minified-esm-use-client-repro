// import from Radix directly in server component fails
import { Theme } from "@radix-ui/themes";
// using a wrapper that declares `use client` works
// import Theme from "../context/theme.js";
import { Welcome } from "./welcome.js";

export const Home = () => {
  return (
    <Theme>
      <Welcome />
    </Theme>
  )	
;
};
