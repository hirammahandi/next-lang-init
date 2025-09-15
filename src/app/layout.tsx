import { FC, PropsWithChildren } from "react";

// CSS
import "./globals.css";

type RootLayoutProps = PropsWithChildren;

const RootLayout: FC<RootLayoutProps> = ({ children }) => {
  return children;
};

export default RootLayout;
