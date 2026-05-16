import { Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function QSCard({Icon,title,color,url}) {
  const navigate = useNavigate();
  return (
  <div onClick={() => navigate(url)}  className={` flex flex-col rounded-2xl hover:scale-105 transition duration-200 justify-center items-center p-5 m-3 ${color}`}>
     <p>{Icon}</p> 
      <h2 className="mt-3">{title}</h2>
  </div>

  );
}