import { GetServerSideProps } from "next";
import { createSpace } from "replicache-nextjs/lib/backend";

function Page() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async () => {
  const listID = crypto.randomUUID().slice(0, 8);
  await createSpace(listID);
  return {
    redirect: {
      destination: `/list/${listID}`,
      permanent: false,
    },
  };
};

export default Page;
