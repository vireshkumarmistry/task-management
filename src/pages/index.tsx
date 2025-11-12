import { useEffect } from "react";
import type { GetServerSideProps } from "next";
import { useDispatch } from "react-redux";
import Head from "next/head";

import { fetchTasks } from "@/store";
import type { AppDispatch } from "@/store";
import { TaskList } from "../components";

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <>
      <Head>
        <title>Task Management App</title>
        <meta name="description" content="Manage your tasks efficiently" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <TaskList />
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/tasks`);
    const initialTasks = await response.json();

    return {
      props: {
        initialTasks,
      },
    };
  } catch (error) {
    console.error("Failed to fetch initial tasks:", error);
    return {
      props: {
        initialTasks: [],
      },
    };
  }
};
