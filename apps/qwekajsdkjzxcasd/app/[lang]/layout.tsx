
import "./styles.css";
import { RootLayoutProps } from "@akanjs/client";
import { System } from "@akanjs/ui";
import { env } from "@qwekajsdkjzxcasd/env/env.client";
import { fetch } from "@qwekajsdkjzxcasd/client";


export const metadata = { title: "qwekajsdkjzxcasd" };

export default function Layout({ children, params }: RootLayoutProps) {
  return (
    <System.Provider
      of={Layout}
      appName="qwekajsdkjzxcasd"
      params={params}
      head={<link rel="icon" href="/favicon.ico" />}
      // className="bg-base-100"
      env={env}
    >
      {children}
    </System.Provider>
  );
}
  