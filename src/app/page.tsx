"use client";
import Toga from "../components/toga";
import SettingsIcon from "../components/settings";
import ActivityIcon from "../components/activity";
import FolderAdd from "../components/folderAdd";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative h-[100vh] bg-blue-900">
      <div className="position absolute right-[25px] bottom-[110px] flex h-[80px] w-[80px] items-center justify-center rounded-2xl bg-white md:right-[40vw]">
        <FolderAdd></FolderAdd>
      </div>
      <div className="flex h-[10vh] items-center justify-center rounded-b-4xl bg-blue-600">
        <input
          className="custom-shadow font-press h-[5vh] w-[90vw] rounded-md border-[3px] border-white px-5"
          type="text"
          placeholder="Search Folder"
        ></input>
      </div>
      <div className="h-[80vh]"></div>
      <div className="flex h-[10vh] items-center justify-between rounded-t-4xl bg-blue-600 px-10 md:mx-[40vw]">
        <button onClick={() => router.replace("/activity")}>
          <ActivityIcon></ActivityIcon>
        </button>
        <button onClick={() => router.replace("/")}>
          <Toga></Toga>
        </button>
        <button onClick={() => router.replace("/settings")}>
          <SettingsIcon></SettingsIcon>
        </button>
      </div>
    </div>
  );
}
