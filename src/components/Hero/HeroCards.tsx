import { motion } from "framer-motion";
import ScrollRow from "./ScrollRow";
import ScrollColumn from "./ScrollColumn";

const HeroCards = ({data}  : {data: any}) => {
  
  return <>
  
        {/* 📱 MOBILE: Left → Right */}
      <div className="lg:hidden overflow-hidden py-6 mr-[50]">
        <ScrollRow items={data?.cards} speed={35} />
      </div>
  
          {/* Right side - Infinite scrolling reels */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="hidden lg:flex items-center justify-center gap-4 h-[600px] overflow-hidden0 relative left-[110px]"
          >
            {/* Gradient overlays for smooth fade */}
            {/* <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" /> */}

            { data?.cards && (<>
              <ScrollColumn items={data?.cards} speed={40} offset={0} /> 
              <ScrollColumn items={[...data?.cards].reverse()} speed={50} offset={-100} />
              <ScrollColumn items={data?.cards.slice(2).concat(data?.cards?.slice(0, 2))} speed={30} offset={-50} />
            </>) }
          </motion.div>

            </>
}

export default HeroCards