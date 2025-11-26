 "use client";

 import React from "react";
 import Title from "./Title";
 import { FaRegUser } from "react-icons/fa6";
 import { HiOutlineMail } from "react-icons/hi";
 import { BiMessageRounded } from "react-icons/bi";
 import Button from "./Button";

 function Contact() {
   return (
     <div id="conect" className="h-screen bg-[url('/1.png')] bg-cover bg-center">
       <div className="h-screen bg-gradient-to-b from-white via-transparent to-white z-10">
         <Title
           title="Connect with me"
           heading="get in touch"
           para="I'd love to hear from you! If you have any questions, comments or feedback, please use the form below."
         />

         <form className="flex flex-col items-center text-sm">
           {/* Full Name & Email */}
           <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8 w-[350px] md:w-[700px]">
             {/* Full Name */}
             <div className="w-full">
               <div className="relative">
                 <input
                   type="text"
                   placeholder=" "
                   id="inputText"
                   className="peer h-12 p-2 mt-2 block w-full border bg-gray-100 border-gray-500/30 rounded outline-none focus:border-primary-400 focus:ring focus:ring-primary-200 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500"
                 />
                 <label
                   htmlFor="inputText"
                   className="absolute left-2 top-0 z-10 -translate-y-2 transform bg-gray-100 px-1 text-xs text-gray-400 transition-all peer-placeholder-shown:translate-y-3 peer-placeholder-shown:text-sm peer-focus:-translate-y-2 peer-focus:text-xs flex items-center"
                 >
                   <FaRegUser className="me-1" /> Full Name
                 </label>
               </div>
             </div>

             {/* Email */}
             <div className="w-full">
               <div className="relative">
                 <input
                   type="email"
                   placeholder=" "
                   id="inputEmail"
                   className="peer h-12 p-2 mt-2 block w-full bg-gray-100 border border-gray-500/30 rounded outline-none focus:border-primary-400 focus:ring focus:ring-primary-200 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500"
                 />
                 <label
                   htmlFor="inputEmail"
                   className="absolute left-2 top-0 z-10 -translate-y-2 transform bg-gray-100 px-1 text-xs text-gray-400 transition-all peer-placeholder-shown:translate-y-3 peer-placeholder-shown:text-sm peer-focus:-translate-y-2 peer-focus:text-xs flex items-center"
                 >
                   <HiOutlineMail className="text-lg me-1" /> E-mail
                 </label>
               </div>
             </div>
           </div>

           {/* Message */}
           <div className="mt-6 w-[350px] md:w-[700px] mb-8">
             <div className="relative">
               <textarea
                 placeholder=" "
                 required
                 id="message"
                 name="message"
                 className="peer h-40 p-2 mt-2 block w-full border bg-gray-100 border-gray-500/30 rounded outline-none focus:border-primary-400 focus:ring focus:ring-primary-200 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500"
               ></textarea>
               <label
                 htmlFor="message"
                 className="absolute left-2 top-0 z-10 -translate-y-2 transform bg-gray-100 px-1 text-xs text-gray-400 transition-all peer-placeholder-shown:translate-y-3 peer-placeholder-shown:text-sm peer-focus:-translate-y-2 peer-focus:text-xs flex items-center"
               >
                 <BiMessageRounded className="text-lg me-1" /> Message
               </label>
             </div>
           </div>

           {/* Submit Button */}
           <Button className="" />
         </form>
       </div>
     </div>
   );
 }

 export default Contact;
