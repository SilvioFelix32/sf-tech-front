import type { GetServerSideProps } from "next";

/**
 * Legacy block page — permanent redirect to home (card 05 / D4).
 */
export default function MobileLegacyRedirect() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: {
    destination: "/",
    permanent: true,
  },
});