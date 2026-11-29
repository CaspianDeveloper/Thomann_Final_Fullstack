import {  Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useThomman } from "../context/DataContext";
import Loader from "../components/Loader";

function RootLayout({searchInpValue , setSearchValue , setStatus , status}) {

  const {loader, error} = useThomman();

  if(loader) return <Loader />


  if (error) return (
    <div className="flex flex-col items-center justify-center gap-5 min-h-screen p-10 text-center dark:bg-gray-900 dark:text-[#01b4bc]">
      <h1 className="text-3xl max-w-xl">The shop is not reachable</h1>
      <p className="text-xl max-w-xl">{error.message}</p>
      <button 
        onClick={() => window.location.reload()}
        className="bg-black text-white font-bold px-8 py-3 rounded-full cursor-pointer hover:bg-[#7e00f3] transition-all dark:bg-gray-800 dark:text-[#01b4bc]"
      >
        Try again
      </button>
    </div>
  )
  return (
    <>
          <Header
          searchInpValue={searchInpValue}
          setSearchValue={setSearchValue}
          setStatus={setStatus}
          status={status}
      />
      
        <Outlet />
        <Footer />
    </>
  )
}

export default RootLayout
