import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function LoadingWidget() {
  return (
    <div className="flex flex-col justify-center items-center gap-10 h-screen -translate-y-1/6">
      <AiOutlineLoading3Quarters className="text-white size-30 animate-spin" />
      <span className="text-white text-4xl">Fetching Data</span>
    </div>
  );
}
