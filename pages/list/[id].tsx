import React from "react";
import { GetServerSideProps } from "next";

import { spaceExists } from "replicache-nextjs/lib/backend";
import { useReplicache } from "replicache-nextjs/lib/frontend";

import App from "../../src/app";
import { mutators } from "../../src/mutators";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { params } = context;
  const { id: listID } = params as { id: string };

  if (!(await spaceExists(listID))) {
    return {
      redirect: {
        destination: `/`,
        permanent: false,
      },
    };
  }

  return {
    props: {
      listID,
    },
  };
};

export default function Home({ listID }: { listID: string }) {
  const rep = useReplicache({ name: listID, mutators });

  if (!rep) {
    return (
      <div className="todoapp">
        <div style={loadingStyle}>
          <p>Loading your todos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="todoapp">
      <App rep={rep} />
    </div>
  );
}

const loadingStyle: React.CSSProperties = {
  textAlign: "center",
  padding: "60px 20px",
  color: "#999",
  fontSize: "18px",
};
