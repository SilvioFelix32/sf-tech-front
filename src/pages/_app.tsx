import Head from "next/head";
import { GetServerSideProps } from "next";
import "@coreui/coreui/dist/css/coreui.min.css";
import { MainApp } from "../components/MainApp";
import { AdminRouteBoundary } from "../components/Admin/AdminRouteBoundary";
import { IProduct } from "../interfaces";
import { getCookie, setCookie } from "../services";
import {
  ProductFilterProvider,
  ProductProvider,
} from "../context";
import { QueryClientProvider, QueryClient } from "react-query";
import { GlobalStyles } from "../styles/global";
import { AppProps as NextAppProps } from "next/app";
import { shouldRetryFailedQuery } from "../utils/queryRetry";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetryFailedQuery,
      refetchOnWindowFocus: false,
    },
  },
});

export const getServerSideProps: GetServerSideProps = async () => {
  const favoriteTheme = getCookie("color-theme");

  if (favoriteTheme) {
    setCookie("color-theme", favoriteTheme, { expires: 30, path: "/" });
  } else {
    setCookie("color-theme", "light", { expires: 30, path: "/" });
  }

  return { props: {} };
};

interface AppProps extends NextAppProps {
  initialProducts: IProduct[];
}

export default function App({
  Component,
  pageProps,
  initialProducts,
}: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductProvider>
        <Head>
          <title>Sf-tech</title>
          <link rel="shortcut icon" href="/favicon.jpg" />
          <meta
            name="viewport"
            content="initial-scale=1.0, width=device-width"
          />
        </Head>
        <ProductFilterProvider initialProducts={initialProducts}>
          <MainApp>
            <AdminRouteBoundary>
              <Component {...pageProps} />
            </AdminRouteBoundary>
            <GlobalStyles />
          </MainApp>
        </ProductFilterProvider>
          </ProductProvider>
      </QueryClientProvider>
  );
}
