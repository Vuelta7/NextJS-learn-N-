"use client";
import Toga from "../../components/toga";
import SettingsIcon from "../../components/settings";
import ActivityIcon from "../../components/activity";
import SignOutIcon from "../../components/signOut";
import AboutUs from "../../components/aboutUs";
import OurTeam from "../../components/ourTeam";
import Policy from "../../components/policy";
import Feedback from "../../components/feedback";
import Themes from "../../components/theme";
import Logo from "../../assets/images/logo_icon.png";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Settings() {
  const router = useRouter();

  return (
    <div className="relative h-[100vh] bg-blue-900">
      <div className="mx-auto mb-[2vh] flex h-[15vh] w-[50vw] flex-col items-center justify-center rounded-b-4xl bg-blue-600">
        <Image src={Logo} alt="logo" className="whiteFilter w-[25vw]"></Image>
        <p className="font-press customTextShadow text-white">Learn-N</p>
      </div>
      <div className="customBoxShadow h-[1vh] w-screen bg-white"></div>
      <div className="flex h-[61vh] flex-col items-start space-y-[4vh] px-5 py-[5vh]">
        <button className="customTextShadow flex space-x-2 text-2xl font-bold text-white">
          <AboutUs></AboutUs>
          <p>About us</p>
        </button>
        <button className="customTextShadow flex space-x-2 text-2xl font-bold text-white">
          <OurTeam></OurTeam>
          <p>Our Team</p>
        </button>
        <button className="customTextShadow flex space-x-2 text-2xl font-bold text-white">
          <Policy></Policy>
          <p>Privacy Policy</p>
        </button>
        <button className="customTextShadow flex space-x-2 text-2xl font-bold text-white">
          <Feedback></Feedback>
          <p>Feedback</p>
        </button>
        <button className="customTextShadow flex space-x-2 text-2xl font-bold text-white">
          <Themes></Themes>
          <p>Themes</p>
        </button>
      </div>
      <div className="customBoxShadow h-[1vh] w-screen bg-white"></div>
      <button className="customTextShadow flex h-[10vh] items-center space-x-1 px-5 text-2xl font-bold text-red-700">
        <SignOutIcon></SignOutIcon>
        <p>Sign Out</p>
      </button>
      <div className="flex h-[10vh] items-center justify-between rounded-t-4xl bg-blue-600 px-10">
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
