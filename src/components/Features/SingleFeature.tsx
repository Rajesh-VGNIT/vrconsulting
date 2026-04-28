import { Feature } from "@/types/feature";
import Link from "next/link";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, paragraph, button } = feature;

  return (
    <div className="w-full border-1 p-3 rounded-md hover:bg-primary/3">
      <div className="wow fadeInUp" data-wow-delay=".15s">
        <div className="bg-primary/10 text-primary mb-6 flex h-[70px] w-[70px] items-center justify-center rounded-md">
          {icon}
        </div>

        <h3 className="mb-4 text-xl font-bold text-black sm:text-2xl lg:text-xl xl:text-2xl dark:text-white">
          {title}
        </h3>

        <p className="text-body-color pr-[10px] text-base leading-relaxed font-medium">
          {paragraph}
        </p>

        {/* {button && (
          <Link
            href={button.href}
            className="inline-block mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          >
            {button.label} →
          </Link>
        )} */}

{button && (
          <Link
            href={button.href}>
        <button className="relative flex items-center justify-center w-40 h-12 hover:bg-blue-600 overflow-hidden text-sm font-semibold indigo-400 uppercase border-2 border-indigo-400 group">
			<div className="absolute w-full h-12 transition-all duration-300 bg-indigo-400 right-full group-hover:right-0"></div>
			<span className="relative transition-all duration-300 group-hover:text-indigo-60">{button.label} →</span>
		</button>
  </Link>
)}


      </div>
    </div>
  );
};

export default SingleFeature;