import { AiOutlineLoading3Quarters } from "react-icons/ai";

const LoadingIcon: React.FC = () => (
  <div className="flex justify-center items-center py-16">
    <AiOutlineLoading3Quarters className="text-blue-500 w-12 h-12 animate-spin" />
  </div>
);

export default LoadingIcon;
